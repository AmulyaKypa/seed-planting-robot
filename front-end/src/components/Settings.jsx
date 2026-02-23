import React from "react";
import "../styles/Settings.css";

export default function Settings({ lang, setLang, t }) {
  return (
    <div className="settings-screen space-y-6 max-w-2xl">
      <h1 className="text-3xl font-bold text-green-800">{t.settingsTitle}</h1>
      <div className="bg-white p-6 rounded-2xl shadow-sm space-y-6 border border-gray-100">
        <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-2xl">F</div>
          <div><h2 className="text-xl font-bold text-gray-800">{t.profile}</h2><p className="text-gray-500">{t.activeRegion}</p></div>
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2">{t.langPref}</label>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50 cursor-pointer">
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="te">తెలుగు (Telugu)</option>
          </select>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors mt-4 shadow">
          {t.saveSettings}
        </button>
      </div>
    </div>
  );
}
