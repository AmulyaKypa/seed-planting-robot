import React, { useState } from "react";
import "../styles/RobotControls.css";

export default function RobotControls({ t, onStatusChange }) {
  const [busy, setBusy] = useState(false);
  const apiKey = import.meta.env.VITE_API_KEY || "";

  async function sendCommand(command) {
    setBusy(true);
    try {
      const res = await fetch("/api/command", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { "x-api-key": apiKey } : {}),
        },
        body: JSON.stringify({ command }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.detail || "Command failed");
      if (onStatusChange) onStatusChange();
    } catch (err) {
      console.error("Robot command error:", err);
      alert("Failed to send command: " + err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="robot-controls card">
      <h3 className="text-lg font-bold">Robot Controls</h3>
      <div className="controls-row" style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
        <button className="btn" onClick={() => sendCommand('pump_on')} disabled={busy}>
          Pump On
        </button>
        <button className="btn secondary" onClick={() => sendCommand('stop')} disabled={busy}>
          Stop
        </button>
      </div>
    </div>
  );
}
