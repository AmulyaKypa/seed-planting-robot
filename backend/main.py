from fastapi import FastAPI, Request, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
import os
import json
import threading
import time
import uuid
import hashlib
from pathlib import Path

try:
    import serial
except Exception:
    serial = None

# load local .env if present (optional, do not commit your real .env)
try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    pass

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# shared state
robot_state = {
    "moisture": 0,
    "temperature": 0,
    "status": "Idle",
    "ai_recommendation": "Waiting for data..."
}

_arduino = None
_reader_thread = None
_stop_event = threading.Event()

# simple file-backed users and sessions
_data_dir = Path(__file__).resolve().parent
_users_file = _data_dir / "users.json"
_sessions_file = _data_dir / "sessions.json"
_users = {}
_sessions = {}


def _load_json(path: Path):
    try:
        if path.exists():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        pass
    return {}


def _save_json(path: Path, data: dict):
    try:
        path.write_text(json.dumps(data, indent=2), encoding="utf-8")
    except Exception as e:
        print(f"Failed to save {path}: {e}")


def _hash_password(password: str, salt: str) -> str:
    return hashlib.sha256((salt + password).encode("utf-8")).hexdigest()


def _ensure_default_user():
    global _users
    _users = _load_json(_users_file)
    if not _users:
        # create default farmer user
        salt = uuid.uuid4().hex
        _users = {"farmer": {"salt": salt, "password": _hash_password("password123", salt)}}
        _save_json(_users_file, _users)


def _load_sessions():
    global _sessions
    _sessions = _load_json(_sessions_file) or {}


def _persist_session(token: str, username: str):
    _sessions[token] = {"user": username, "created": time.time()}
    _save_json(_sessions_file, _sessions)


def _delete_session(token: str):
    if token in _sessions:
        del _sessions[token]
        _save_json(_sessions_file, _sessions)


# initialize users and sessions on import
_ensure_default_user()
_load_sessions()


def _init_arduino():
    global _arduino
    if serial is None:
        print("pyserial not installed; skipping Arduino connection")
        _arduino = None
        return

    port = os.getenv("ARDUINO_PORT", "COM3")
    baud = int(os.getenv("ARDUINO_BAUD", "9600"))
    try:
        _arduino = serial.Serial(port, baud, timeout=1)
        print(f"Connected to Arduino on {port} at {baud}bps")
    except Exception as e:
        print(f"Could not open serial port {port}: {e}")
        _arduino = None


def read_from_arduino(stop_event: threading.Event):
    global robot_state, _arduino
    while not stop_event.is_set():
        try:
            if _arduino and getattr(_arduino, "in_waiting", 0) > 0:
                raw = _arduino.readline()
                if not raw:
                    time.sleep(0.1)
                    continue
                try:
                    line = raw.decode("utf-8").strip()
                except Exception:
                    line = raw.decode("latin-1").strip()

                if not line:
                    time.sleep(0.1)
                    continue

                try:
                    data = json.loads(line)
                except Exception as e:
                    print(f"Failed to parse JSON from Arduino: {e} -- {line}")
                    time.sleep(0.1)
                    continue

                action = "Continuing path."
                moisture = data.get("moisture")
                if isinstance(moisture, (int, float)):
                    if moisture < 20:
                        action = "Soil too dry. Activating water pump."
                        if _arduino:
                            _arduino.write(b'{"command": "pump_on"}\n')
                    elif moisture > 60:
                        action = "Soil too wet. Halting planting."
                        if _arduino:
                            _arduino.write(b'{"command": "stop"}\n')

                robot_state = {
                    "moisture": data.get("moisture", robot_state.get("moisture")),
                    "temperature": data.get("temperature", robot_state.get("temperature")),
                    "status": "Active",
                    "ai_recommendation": action,
                }
        except Exception as e:
            print(f"Error in Arduino reader: {e}")
        time.sleep(0.5)


@app.on_event("startup")
def startup_event():
    global _reader_thread, _stop_event
    _init_arduino()
    _stop_event.clear()
    _reader_thread = threading.Thread(target=read_from_arduino, args=(_stop_event,), daemon=True)
    _reader_thread.start()
    print("Arduino reader thread started")


@app.on_event("shutdown")
def shutdown_event():
    global _arduino, _stop_event
    _stop_event.set()
    try:
        if _arduino and _arduino.is_open:
            _arduino.close()
            print("Closed Arduino serial connection")
    except Exception:
        pass


@app.get("/api/dashboard")
def get_dashboard():
    return robot_state


def _get_token_from_request(request: Request):
    auth = request.headers.get("Authorization") or ""
    if auth.startswith("Bearer "):
        return auth.split(" ", 1)[1]
    # fallback to x-session-token
    return request.headers.get("x-session-token")


@app.post("/api/login")
async def login(payload: dict):
    username = (payload or {}).get("username")
    password = (payload or {}).get("password")
    if not username or not password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing username or password")

    user = _users.get(username)
    if not user:
        # register new user
        salt = uuid.uuid4().hex
        _users[username] = {"salt": salt, "password": _hash_password(password, salt)}
        _save_json(_users_file, _users)
    else:
        expected = _hash_password(password, user["salt"])
        if expected != user["password"]:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")

    token = uuid.uuid4().hex
    _persist_session(token, username)
    return {"token": token, "user": username}


@app.get("/api/me")
async def me(request: Request):
    token = _get_token_from_request(request)
    if not token or token not in _sessions:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session")
    return {"user": _sessions[token]["user"]}


@app.post("/api/logout")
async def logout(request: Request):
    token = _get_token_from_request(request)
    if token:
        _delete_session(token)
    return {"ok": True}


def _verify_api_key(request: Request):
    configured = os.getenv("API_KEY")
    if configured:
        key = request.headers.get("x-api-key")
        if not key or key != configured:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid API key")


@app.post("/api/command")
async def send_command(payload: dict, request: Request):
    """Send a simple command to the robot via serial. Header `x-api-key` required when `API_KEY` is set."""
    _verify_api_key(request)

    cmd = payload.get("command") if isinstance(payload, dict) else None
    if not cmd:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Missing command")

    # write to serial if available
    try:
        if _arduino and _arduino.is_open:
            _arduino.write((json.dumps({"command": cmd}) + "\n").encode("utf-8"))
    except Exception as e:
        print(f"Failed to write to Arduino: {e}")

    # update shared state for frontend
    robot_state["status"] = "Active"
    robot_state["ai_recommendation"] = f"Last command: {cmd}"

    return {"ok": True, "command": cmd}
