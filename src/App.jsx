import React, { useState, useEffect } from "react";
import { supabase } from "./supabase";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function App() {
  const [darkMode, setDarkMode] = useState(true); //  default dark
  //const toggleTheme = () => setDarkMode(!darkMode);
  const [activeField, setActiveField] = useState("field-1");
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const latest = readings.length > 0 ? readings[0] : null;

  const fetchData = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("readings")
      .select("*")
      .order("ts", { ascending: false });

    if (!error) {
      setReadings(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fields = ["field-1", "field-2", "field-3"];
  const fieldData = readings.filter((r) => r.device === activeField);

//   const latestByField = {
//   "field-1": readings.filter((r) => r.device === "field-1")[0],
//   "field-2": readings.filter((r) => r.device === "field-2")[0],
//   "field-3": readings.filter((r) => r.device === "field-3")[0],
// };

  
  const toggleTheme = () => setDarkMode(!darkMode);

  const modeClass = darkMode
    ? "bg-slate-900 text-slate-100"
    : "bg-slate-100 text-slate-800";

function getBannerStatus(heatIndex) {
  if (heatIndex === undefined || heatIndex === null) {
    return { label: "No Data", color: "bg-slate-300 text-slate-700" };
  }

  if (heatIndex >= 90 && heatIndex <= 103) {
    return { label: " Extreme Caution", color: "bg-red-200 text-red-900 border-red-400" };
  } else if (heatIndex >= 80 && heatIndex < 90) {
    return { label: " Caution (Hot)", color: "bg-yellow-200 text-yellow-900 border-yellow-400" };
  } else if (heatIndex >= 40 && heatIndex <= 45) {
    return { label: " Caution (Cold)", color: "bg-blue-200 text-blue-900 border-blue-400" };
  } else if (heatIndex >= 10 && heatIndex <= 19) {
    return { label: " Extreme Cold Caution", color: "bg-cyan-100 text-cyan-800 border-cyan-400" };
  } else {
    return { label: "Normal Conditions", color: "bg-green-200 text-green-900 border-green-400" };
  }
}

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header
        className={`flex items-center justify-between px-8 py-4 border-b ${
          darkMode
            ? "border-slate-700 bg-slate-800/80 text-slate-100"
            : "border-slate-200 bg-white/80 text-slate-800"
        } backdrop-blur-md shadow-sm`}
      >
        <h1 className="text-xl font-semibold tracking-tight flex items-center gap-2">
          <span
            className={`inline-block h-3 w-3 rounded-full ${
              darkMode ? "bg-cyan-400" : "bg-cyan-600"
            }`}
          ></span>
          Heat-in-Up Dashboard
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className={`px-3 py-2 text-sm rounded-lg border shadow-sm ${
              darkMode
                ? "bg-slate-700 border-slate-600 hover:bg-slate-600"
                : "bg-slate-100 border-slate-300 hover:bg-slate-200"
            }`}
          >
            {darkMode ? "Light" : "Dark"}
          </button>

          <button
            onClick={fetchData}
            className={`px-3 py-2 text-sm rounded-lg shadow-sm ${
              darkMode
                ? "bg-cyan-600 hover:bg-cyan-500 text-white"
                : "bg-cyan-500 hover:bg-cyan-400 text-white"
            }`}
          >
             Refresh
          </button>
        </div>
      </header>

{/* Show loading message first */}
{loading && (
  <div className="text-center text-slate-500 py-3">Loading data...</div>
)}

{/* Show banner only when data exists */}
{!loading && latest && (
  <div className={`border-y py-3 ${getBannerStatus(latest.hi_f).color}`}>
    <div className="mx-auto max-w-6xl px-4 text-center font-semibold">
      {getBannerStatus(latest.hi_f).label} — Heat Index: {latest.hi_f?.toFixed(1)}°F
    </div>
  </div>
)}
     
      
  {/* Field Tabs */}
      <nav className="flex justify-center gap-3 mt-6">
        {fields.map((f) => (
          <button
            key={f}
            onClick={() => setActiveField(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium border ${
              activeField === f
                ? "bg-cyan-600 border-cyan-500 text-white"
                : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700"
            }`}
          >
            {f.replace("-", " ").toUpperCase()}
          </button>
        ))}
       </nav>
      
      {/* // //matric Cards  */}
      <main className="flex-1 flex flex-col items-center mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full px-8">
         
          <MetricCard label="Temp" value={fieldData[0]?.t_c}  unit="°C" />
          <MetricCard label="Temp (F)" value={fieldData[0]?.t_f} unit="°F" />
          <MetricCard label="Humidity" value={fieldData[0]?.rh} unit="%" />
          <MetricCard label="Pressure" value={fieldData[0]?.p_hpa} unit="hPa" />
          <MetricCard label="Heat Index" value={fieldData[0]?.hi_f} unit="°F" />
          <MetricCard label="Wind Speed" value={fieldData[0]?.wind_mps} unit="m/s" />
          <MetricCard label="Wind Dir" value={fieldData[0]?.wind_dir_deg} unit="°" />
          <MetricCard label="Rainfall" value={fieldData[0]?.rain_mm} unit="mm" />
        </div>

        {/* Chart */}
        <div className="max-w-6xl w-full px-8 mt-8">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-inner">
            <h2 className="text-slate-300 text-sm mb-2 font-semibold">
              {activeField.replace("-", " ").toUpperCase()} · Last 2 Hours
            </h2>
            {fieldData.length > 0 ? (
  <>
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={fieldData}>
        <defs>
          <linearGradient id="colorHi" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#0f172a" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="ts"
          tickFormatter={(t) =>
            new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          }
          stroke="#94a3b8"
          tick={{ fontSize: 10 }}
        />
        <YAxis stroke="#94a3b8" tick={{ fontSize: 10 }} />
        <Tooltip
          contentStyle={{
            background: "#1e293b",
            border: "1px solid #475569",
            borderRadius: "8px",
            color: "white",
          }}
          labelFormatter={(t) => new Date(t).toLocaleTimeString()}
        />
        <Area
          type="monotone"
          dataKey="hi_f"
          stroke="#d49606ff"
          fillOpacity={1}
          fill="url(#colorHi)"
        />
      </AreaChart>
    </ResponsiveContainer>

    {/* Table that showing all data */}
    <div className="mt-6 bg-slate-800 border border-slate-700 rounded-2xl p-4 overflow-x-auto shadow-inner">
      <h3 className="text-slate-300 text-sm font-medium mb-3">
        Detailed Readings ({activeField.toUpperCase()})
      </h3>
      <table className="w-full text-sm text-slate-400">
        <thead>
          <tr className="text-slate-300 border-b border-slate-700">
            <th className="text-left py-2 px-2">Timestamp</th>
            <th className="text-left py-2 px-2">Temp (°C)</th>
            <th className="text-left py-2 px-2">Temp (°F)</th>
            <th className="text-left py-2 px-2">Humidity</th>
            <th className="text-left py-2 px-2">Pressure</th>
            <th className="text-left py-2 px-2">Heat Index</th>
            <th className="text-left py-2 px-2">Wind</th>
            <th className="text-left py-2 px-2">Dir</th>
            <th className="text-left py-2 px-2">Rain</th>
            <th className="text-left py-2 px-2">Zone</th>
          </tr>
        </thead>
        <tbody>
          {fieldData.map((r) => (
            <tr key={r.id} className="border-b border-slate-800 hover:bg-slate-700/30">
              <td className="py-1 px-2">{new Date(r.ts).toLocaleTimeString()}</td>
              <td className="py-1 px-2">{r.t_c ?? "--"}</td>
              <td className="py-1 px-2">{r.t_f ?? "--"}</td>
              <td className="py-1 px-2">{r.rh ?? "--"}</td>
              <td className="py-1 px-2">{r.p_hpa ?? "--"}</td>
              <td className="py-1 px-2">{r.hi_f ?? "--"}</td>
              <td className="py-1 px-2">{r.wind_mps ?? "--"}</td>
              <td className="py-1 px-2">{r.wind_dir_deg ?? "--"}</td>
              <td className="py-1 px-2">{r.rain_mm ?? "--"}</td>
              <td className="py-1 px-2">{r.zone ?? "--"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
) : (
  <div className="text-slate-500 text-center py-10 italic">
    No data available.
  </div>
)}

          </div>
        </div>
      </main>

      <footer className="text-xs text-slate-500 text-center py-6 border-t border-slate-700 mt-10">
        © 2025 Heat-in-Up -UI.
      </footer>
    </div>
  );
}

// Metric card component
function MetricCard({ label, value, unit }) {
  const display = value !== undefined && value !== null ? value : "No data";
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition">
      <div className="text-slate-400 text-sm mb-1 font-medium">{label}</div>
      <div className="text-2xl font-semibold text-white">
        {display} {display !== "No data" && <span className="text-slate-400 text-base">{unit}</span>}
      </div>
    </div>
  );
}
