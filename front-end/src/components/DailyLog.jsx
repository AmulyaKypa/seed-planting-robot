import React from "react";
import "../styles/DailyLog.css";

export default function DailyLog({ t }) {
  const entries = [
    { date: "2026-02-20", fertility: "Medium", note: t.good },
    { date: "2026-02-21", fertility: "High", note: t.good },
    { date: "2026-02-22", fertility: "Low", note: "Irrigated" },
  ];

  return (
    <div className="dailylog-screen space-y-4 mt-6">
      <h2 className="text-2xl font-bold text-gray-800">{t.dailyTitle}</h2>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-gray-600">
              <th className="pb-2">{t.date}</th>
              <th className="pb-2">{t.fertility}</th>
              <th className="pb-2">Notes</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.date} className="border-t">
                <td className="py-2 text-sm text-gray-700">{e.date}</td>
                <td className="py-2 text-sm text-gray-700">{e.fertility}</td>
                <td className="py-2 text-sm text-gray-700">{e.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
