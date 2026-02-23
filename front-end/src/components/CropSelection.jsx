import React from "react";
import "../styles/CropSelection.css";

export default function CropSelection({ t, selectedCrop, setSelectedCrop }) {
  return (
    <div className="crops-screen space-y-6">
      <h1 className="text-3xl font-bold text-green-800">{t.cropTitle}</h1>
      <div className="bg-white p-6 rounded-2xl shadow-sm max-w-md border border-gray-100">
        <label className="block text-green-800 font-bold mb-3 text-lg">{t.chooseCrop}</label>
        <select 
          value={selectedCrop} 
          onChange={e => setSelectedCrop(e.target.value)}
          className="w-full p-4 border-2 border-green-100 rounded-xl bg-gray-50 focus:border-green-500 focus:ring-0 outline-none transition-colors text-lg cursor-pointer"
        >
          {Object.keys(t.crops).map(k => <option key={k} value={k}>{t.crops[k]}</option>)}
        </select>
      </div>
    </div>
  );
}
