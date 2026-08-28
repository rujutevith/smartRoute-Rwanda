"use client";
import { Phone, MapPin, Wifi, WifiOff, User } from "lucide-react";

const mockDrivers = [
  { id: "D-001", name: "Jean Mutoni", phone: "+250 788 001 001", city: "Kigali", vehicle: "RAC 234B", status: "active", shipments: 128, rating: 4.9, lat: -1.944, lng: 30.062 },
  { id: "D-002", name: "Alice Uwase", phone: "+250 788 002 002", city: "Kigali", vehicle: "RAB 567K", status: "idle", shipments: 89, rating: 4.7, lat: -1.932, lng: 30.051 },
  { id: "D-003", name: "Peter Kagabo", phone: "+250 788 003 003", city: "Gatuna", vehicle: "RAD 891L", status: "active", shipments: 213, rating: 4.8, lat: -1.338, lng: 29.754 },
  { id: "D-004", name: "David Ochieng", phone: "+254 701 004 004", city: "Nairobi", vehicle: "KCA 123X", status: "active", shipments: 67, rating: 4.6, lat: -1.286, lng: 36.817 },
  { id: "D-005", name: "James Okello", phone: "+256 701 005 005", city: "Kampala", vehicle: "UAX 456P", status: "offline", shipments: 34, rating: 4.5, lat: 0.316, lng: 32.582 },
  { id: "D-006", name: "Amina Hassan", phone: "+255 701 006 006", city: "Dar es Salaam", vehicle: "T 789 DM", status: "idle", shipments: 156, rating: 4.8, lat: -6.792, lng: 39.209 },
];

const statusConfig: Record<string, { label: string; dot: string; text: string }> = {
  active:  { label: "Active",  dot: "bg-rwandan-400 animate-pulse", text: "text-rwandan-400" },
  idle:    { label: "Idle",    dot: "bg-amber-400",                  text: "text-amber-400" },
  offline: { label: "Offline", dot: "bg-slate-600",                  text: "text-slate-500" },
};

export default function DriversPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Fleet Drivers</h3>
          <p className="text-slate-500 text-sm mt-1">{mockDrivers.length} drivers across the EAC network</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-safari-500 to-savanna-500 text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg">
          <User className="w-4 h-4" />
          Add Driver
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {mockDrivers.map((d) => {
          const sc = statusConfig[d.status];
          const StatusIcon = d.status === "offline" ? WifiOff : Wifi;
          return (
            <div key={d.id} className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all cursor-pointer group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-safari-500/5 blur-2xl rounded-full group-hover:bg-safari-500/10 transition" />

              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-safari-500/20 to-savanna-500/20 border border-safari-500/20 flex items-center justify-center text-safari-400 font-black text-lg">
                    {d.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{d.name}</p>
                    <p className="text-slate-500 text-xs font-mono">{d.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${sc.dot}`} />
                  <span className={`text-xs font-bold ${sc.text}`}>{sc.label}</span>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2.5 mb-5">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Phone className="w-3.5 h-3.5 flex-shrink-0 text-slate-600" />
                  <span>{d.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0 text-slate-600" />
                  <span>{d.city}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <StatusIcon className="w-3.5 h-3.5 flex-shrink-0 text-slate-600" />
                  <span>Vehicle: <span className="font-mono text-slate-300 font-semibold">{d.vehicle}</span></span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center justify-between border-t border-slate-800 pt-4">
                <div className="text-center">
                  <p className="text-white font-black text-lg">{d.shipments}</p>
                  <p className="text-slate-600 text-[10px] uppercase tracking-wider font-semibold">Shipments</p>
                </div>
                <div className="text-center">
                  <p className="text-safari-400 font-black text-lg">⭐ {d.rating}</p>
                  <p className="text-slate-600 text-[10px] uppercase tracking-wider font-semibold">Rating</p>
                </div>
                <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold rounded-xl transition">
                  Assign Job
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
