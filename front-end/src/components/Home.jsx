import React from "react";
import "../styles/Home.css";

export default function Home({ t }) {
  return (
    <div className="home-screen animate-fade-in space-y-6">
      <h1 className="text-4xl font-extrabold text-green-800">{t.welcome}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-green-100">
          <h2 className="text-2xl font-bold text-green-600 mb-4">{t.title}</h2>
          <p className="text-gray-600 text-lg mb-6">{t.desc1}</p>
          <div className="bg-green-50 p-4 rounded-xl border-l-4 border-green-500 text-green-800 font-medium">
            {t.tip}
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 flex flex-col justify-center">
          <h2 className="text-xl font-bold text-gray-800 mb-5">Farm Overview (Mock Data)</h2>
          <ul className="space-y-4">
            <li className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-600 font-medium">Active Robots:</span> 
              <span className="font-bold text-green-600">1 Online</span>
            </li>
            <li className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-600 font-medium">Total Area Seeded:</span> 
              <span className="font-bold text-gray-800">2.4 Acres</span>
            </li>
            <li className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-600 font-medium">Seed Inventory:</span> 
              <span className="font-bold text-orange-500">Low (45 kg)</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">Last Rain:</span> 
              <span className="font-bold text-gray-800">3 Days Ago</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
