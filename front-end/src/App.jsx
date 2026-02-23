import React, { useState, useEffect } from "react";
import { translations } from "./utils/translations";

import AuthScreen from "./components/AuthScreen";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import DailyLog from "./components/DailyLog";
import CropSelection from "./components/CropSelection";
import SeedScan from "./components/SeedScan";
import SoilAnalysis from "./components/SoilAnalysis";
import YieldAnalysis from "./components/YieldAnalysis";
import Settings from "./components/Settings";

export default function App() {
  const [auth, setAuth] = useState(false);
  const [lang, setLang] = useState("en"); 
  const [tab, setTab] = useState("home");
  const [crop, setCrop] = useState("wheat");

  const t = translations[lang] || translations["en"];

  useEffect(() => {
    const tok = localStorage.getItem("sf_token");
    if (!tok) return;
    (async () => {
      try {
        const res = await fetch('/api/me', { headers: { Authorization: `Bearer ${tok}` } });
        if (res.ok) setAuth(true);
        else localStorage.removeItem('sf_token');
      } catch (e) {
        localStorage.removeItem('sf_token');
      }
    })();
  }, []);

  if (!auth) {
    return <AuthScreen onLogin={() => setAuth(true)} lang={lang} setLang={setLang} t={t} />;
  }

  return (
    <div className="min-h-screen bg-green-50/50 font-sans text-gray-800">
      <Navbar activeTab={tab} setActiveTab={setTab} onLogout={async () => { const tok = localStorage.getItem('sf_token'); if (tok) { try { await fetch('/api/logout', { method: 'POST', headers: { Authorization: `Bearer ${tok}` } }); } catch {} } localStorage.removeItem('sf_token'); setAuth(false); }} t={t} />
      
      <main className="max-w-6xl mx-auto p-4 md:p-8">
        {tab === "home" && <Home t={t} />}
        
        {tab === "dashboard" && (
          <>
            <Dashboard t={t} />
            <DailyLog t={t} />
          </>
        )}
        
        {tab === "crop" && (
          <>
            <CropSelection t={t} selectedCrop={crop} setSelectedCrop={setCrop} />
            <SeedScan t={t} />
          </>
        )}
        
        {tab === "analysis" && (
          <>
            <SoilAnalysis t={t} />
            <YieldAnalysis t={t} selectedCrop={crop} />
          </>
        )}
        
        {tab === "settings" && <Settings lang={lang} setLang={setLang} t={t} />}
      </main>
    </div>
  );
}