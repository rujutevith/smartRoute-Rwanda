"use client";
import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Dynamically import Map component to avoid SSR issues with Leaflet
const Map = dynamic(() => import('@/components/MapComponent'), { ssr: false, loading: () => <div className="w-full h-full bg-slate-900 animate-pulse flex items-center justify-center rounded-2xl border border-slate-800"><p className="text-brand-500 font-bold uppercase tracking-widest">Loading Telemetry Grid...</p></div> });

export default function Dashboard() {
  const [activeVehicles, setActiveVehicles] = useState(14);
  const [pendingOrders, setPendingOrders] = useState(3);
  const [completedToday, setCompletedToday] = useState(42);

  return (
    <div className="h-full flex flex-col gap-6">
      
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Active Vehicles in Transit", val: activeVehicles, color: "text-brand-400" },
          { label: "Pending Dispatches", val: pendingOrders, color: "text-amber-400" },
          { label: "Completed Deliveries Today", val: completedToday, color: "text-cyan-400" }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col justify-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
            <p className="text-slate-400 font-medium text-sm mb-2">{stat.label}</p>
            <h3 className={`text-4xl font-extrabold ${stat.color}`}>{stat.val}</h3>
          </div>
        ))}
      </div>

      {/* Main Map Container */}
      <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative shadow-2xl">
        {/* Floating Controls Overlay */}
        <div className="absolute top-4 left-4 z-[400] flex flex-col gap-2">
          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
            <div className="w-2.5 h-2.5 bg-brand-500 rounded-full animate-ping"></div>
            <span className="text-xs font-bold text-white uppercase tracking-wider">Live Feed Active</span>
          </div>
        </div>
        
        {/* Map Component */}
        <Map />
      </div>
    </div>
  );
}
