import React, { useState } from "react";
import "../styles/AuthScreen.css";

export default function AuthScreen({ onLogin, lang, setLang, t }) {
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    (async () => {
      try {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: user, password: pass })
        });
        const json = await res.json();
        if (!res.ok) {
          setErr(json.detail || 'Login failed');
          return;
        }
        localStorage.setItem('sf_token', json.token);
        setErr(false);
        onLogin();
      } catch (err) {
        setErr('Network error');
      }
    })();
  };

  return (
    <div className="auth-screen flex items-center justify-center min-h-screen bg-green-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center transition-all">
        <h2 className="text-3xl font-bold text-green-800 mb-6">
          {isLogin ? t.loginTitle : t.signupTitle}
        </h2>
        
        {err && isLogin && <p className="text-red-500 mb-4">{t.err}</p>}
        {err && !isLogin && <p className="text-red-500 mb-4">Username &gt; 2 chars, Password &gt; 4 chars</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          {!isLogin && (
            <div className="mb-2">
              <label className="block text-gray-700 text-sm font-bold mb-2">{t.chooseLangStart}</label>
              <select 
                value={lang} 
                onChange={(e) => setLang(e.target.value)} 
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="te">తెలుగు (Telugu)</option>
              </select>
            </div>
          )}
          <div>
            <input className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50" placeholder={t.user} value={user} onChange={e => setUser(e.target.value)} />
          </div>
          <div>
            <input className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50" type="password" placeholder={t.pass} value={pass} onChange={e => setPass(e.target.value)} />
          </div>
          <button className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 mt-2 rounded-lg transition-colors shadow-md">
            {isLogin ? t.loginBtn : t.signupBtn}
          </button>
        </form>

        <button onClick={() => { setIsLogin(!isLogin); setErr(false); }} className="mt-6 text-green-600 hover:text-green-800 font-medium underline transition-colors">
          {isLogin ? t.toggleToSignup : t.toggleToLogin}
        </button>
      </div>
    </div>
  );
}