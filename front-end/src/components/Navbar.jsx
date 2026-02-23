import React from "react";
import "../styles/Navbar.css";

export default function Navbar({ activeTab, setActiveTab, onLogout, t }) {
  const tabs = ['home', 'dashboard', 'crop', 'analysis', 'settings'];
  const keyMap = {
    home: 'navHome',
    dashboard: 'navDash',
    crop: 'navCrops',
    analysis: 'navAI',
    settings: 'navSettings',
  };

  return (
    <nav className="app-navbar bg-green-800 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-xl font-bold flex items-center gap-2">🌾 AgriBot Panel</h1>

        <div className="flex gap-2 flex-wrap justify-center">
          {tabs.map((tb) => (
            <button
              key={tb}
              onClick={() => setActiveTab(tb)}
              className={`nav-btn ${activeTab === tb ? 'active' : ''}`}
            >
              {t[keyMap[tb] || `nav${tb.charAt(0).toUpperCase() + tb.slice(1)}`]}
            </button>
          ))}
        </div>

        <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-colors shadow-md text-sm md:text-base">
          {t.logout}
        </button>
      </div>
    </nav>
  );
}