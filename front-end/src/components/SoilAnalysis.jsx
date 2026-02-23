import React from "react";
import "../styles/SoilAnalysis.css";

export default function SoilAnalysis({ t }) {
  return (
    <div className="soil-screen space-y-6 mb-12">
      <h1 className="text-3xl font-bold text-green-800">{t.soilTitle}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Macronutrients (NPK)</h3>
          <div className="space-y-5">
            <div><div className="flex justify-between mb-1"><span className="text-sm font-medium text-gray-700">Nitrogen (N)</span><span className="text-sm font-medium text-gray-700">45 mg/kg</span></div><div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-blue-500 h-2.5 rounded-full" style={{width: '45%'}}></div></div></div>
            <div><div className="flex justify-between mb-1"><span className="text-sm font-medium text-gray-700">Phosphorus (P)</span><span className="text-sm font-medium text-gray-700">20 mg/kg</span></div><div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-green-500 h-2.5 rounded-full" style={{width: '60%'}}></div></div></div>
            <div><div className="flex justify-between mb-1"><span className="text-sm font-medium text-gray-700">Potassium (K)</span><span className="text-sm font-medium text-gray-700">110 mg/kg</span></div><div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-purple-500 h-2.5 rounded-full" style={{width: '85%'}}></div></div></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center gap-4">
          <div className="flex justify-between items-center border-b pb-3"><span className="text-gray-600 font-medium">pH Level</span><span className="text-xl font-bold text-green-700">6.5 (Optimal)</span></div>
          <div className="flex justify-between items-center border-b pb-3"><span className="text-gray-600 font-medium">Organic Matter</span><span className="text-xl font-bold text-green-700">4.2%</span></div>
          <div className="flex justify-between items-center"><span className="text-gray-600 font-medium">Soil Texture</span><span className="text-xl font-bold text-gray-800">Loamy Sand</span></div>
        </div>
      </div>
      <div className="bg-blue-50 p-6 rounded-2xl shadow-sm border-l-4 border-blue-500 mt-6">
        <p className="font-bold text-blue-800 mb-2">{t.aiResult}</p>
        <p className="text-blue-900 leading-snug">{t.aiRec}</p>
      </div>
    </div>
  );
}
