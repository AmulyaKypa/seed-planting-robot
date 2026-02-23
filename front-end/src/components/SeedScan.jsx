import React, { useState } from "react";
import "../styles/SeedScan.css";

export default function SeedScan({ t }) {
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
      setAnalyzing(true);
      setResult(null);
      setTimeout(() => {
        setAnalyzing(false);
        setResult({ viability: "94%", health: "Excellent", defectRate: "< 2%" });
      }, 1500);
    }
  };

  return (
    <div className="seedscan-screen space-y-6 mt-12">
      <h1 className="text-3xl font-bold text-green-800">{t.scanTitle}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <label className="block text-green-800 font-bold mb-3 text-lg">{t.uploadSeed}</label>
          <input type="file" accept="image/*" capture="environment" onChange={handleImageChange} className="w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-bold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 transition-colors cursor-pointer" />
          {image && (
            <div className="mt-6">
              <h3 className="text-gray-700 font-medium mb-2">{t.preview}</h3>
              <img src={image} alt="Seed Preview" className="w-full h-48 object-cover rounded-xl shadow-md border border-gray-200" />
            </div>
          )}
        </div>
        
        {image && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <h3 className="text-xl font-bold text-green-800 mb-4">AI Scan Results</h3>
            {analyzing ? (
              <div className="flex items-center gap-3 text-blue-600 font-medium animate-pulse">
                <div className="w-5 h-5 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                Analyzing seed structure...
              </div>
            ) : result ? (
              <ul className="space-y-4">
                <li className="flex justify-between border-b pb-2"><span className="text-gray-600">Germination Viability</span><span className="font-bold text-green-600">{result.viability}</span></li>
                <li className="flex justify-between border-b pb-2"><span className="text-gray-600">Seed Health</span><span className="font-bold text-green-600">{result.health}</span></li>
                <li className="flex justify-between"><span className="text-gray-600">Defect Rate</span><span className="font-bold text-gray-800">{result.defectRate}</span></li>
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}