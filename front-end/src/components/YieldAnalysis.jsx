import React from "react";
import "../styles/YieldAnalysis.css";

export default function YieldAnalysis({ t, selectedCrop }) {
  const mockYield = { wheat: "3.5 Tons/Acre", rice: "4.1 Tons/Acre", maize: "2.8 Tons/Acre", cotton: "1.2 Tons/Acre" };
  return (
    <div className="yield-screen space-y-6">
      <h1 className="text-3xl font-bold text-green-800">{t.yieldTitle}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500">{t.expected} ({t.crops[selectedCrop]})</h3>
          <p className="text-3xl font-bold text-green-700 mt-2">{mockYield[selectedCrop]}</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 p-6 rounded-2xl shadow-sm">
          <h3 className="text-yellow-800 font-bold mb-2 text-lg">{t.bestNext}</h3>
          <p className="text-yellow-900 leading-relaxed">
            Based on historical soil moisture depletion, switching to <strong className="font-extrabold">{selectedCrop === 'rice' ? t.crops['wheat'] : t.crops['rice']}</strong> will increase profitability by 15%.
          </p>
        </div>
      </div>
    </div>
  );
}