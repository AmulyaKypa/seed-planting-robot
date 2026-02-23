import React, { useState, useEffect } from "react";
import RobotControls from "./RobotControls";
import "../styles/Dashboard.css";

export default function Dashboard({ t }) {
  const [data, setData] = useState({ moisture: "--", temperature: "--", status: "Connecting...", ai_recommendation: "Waiting..." });

  async function fetchDashboard() {
    try {
      const res = await fetch('/api/dashboard');
      if (!res.ok) throw new Error('Network');
      const json = await res.json();
      setData({
        moisture: json.moisture ?? data.moisture,
        temperature: json.temperature ?? json.temp ?? data.temperature,
        status: json.status ?? data.status,
        ai_recommendation: json.ai_recommendation ?? data.ai_recommendation,
      });
    } catch (err) {
      // fallback to a small random update when backend unavailable
      const moist = Math.floor(15 + Math.random() * 30);
      setData({
        moisture: moist,
        temperature: Math.floor(25 + Math.random() * 10),
        status: moist < 20 ? 'Watering' : 'Planting Seeds',
        ai_recommendation: moist < 20 ? 'Soil too dry. Activating water pump.' : 'Moisture optimal. Continuing path.'
      });
    }
  }

  useEffect(() => {
    fetchDashboard();
    const id = setInterval(fetchDashboard, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="dashboard-screen space-y-6">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'1rem', flexWrap:'wrap'}}>
        <h1 className="text-3xl font-bold text-green-800">{t.dashTitle}</h1>
        <div style={{minWidth:200}}>
          <RobotControls t={t} onStatusChange={fetchDashboard} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <h3 className="text-gray-500 font-medium">{t.moisture}</h3>
          <p className="text-4xl font-bold text-gray-800 mt-2">{data.moisture}%</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 font-medium">{t.temp}</h3>
          <p className="text-4xl font-bold text-gray-800 mt-2">{data.temperature}°C</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 font-medium">{t.robotStatus}</h3>
          <p className="text-xl font-bold text-purple-700 mt-2">{data.status}</p>
        </div>
        <div className="card">
          <h3 className="text-gray-500 font-medium">{t.aiAction}</h3>
          <p className="text-lg font-medium text-green-700 mt-2 leading-snug">{data.ai_recommendation}</p>
        </div>
      </div>
    </div>
  );
}
