"use client";
import { useState } from "react";
import { Package, Clock, CheckCircle, XCircle, Truck, Plus, Search, Filter } from "lucide-react";

const mockShipments = [
  { id: "SR-001", tracking: "SR-1724800001-A3X", origin: "Kigali, Rwanda", dest: "Nairobi, Kenya", driver: "Jean Mutoni", status: "IN_TRANSIT", price: 850000, date: "2026-08-28" },
  { id: "SR-002", tracking: "SR-1724800002-B7Y", origin: "Gatuna Border", dest: "Kampala, Uganda", driver: "Alice Uwase", status: "PENDING", price: 420000, date: "2026-08-28" },
  { id: "SR-003", tracking: "SR-1724800003-C9Z", origin: "Kigali, Rwanda", dest: "Dar es Salaam, Tanzania", driver: "Peter Kagabo", status: "DELIVERED", price: 1200000, date: "2026-08-27" },
  { id: "SR-004", tracking: "SR-1724800004-D2W", origin: "Musanze, Rwanda", dest: "Kigali, Rwanda", driver: "—", status: "PENDING", price: 180000, date: "2026-08-28" },
  { id: "SR-005", tracking: "SR-1724800005-E5Q", origin: "Kigali, Rwanda", dest: "Mombasa, Kenya", driver: "David Ochieng", status: "ASSIGNED", price: 970000, date: "2026-08-27" },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  PENDING:    { label: "Pending",    color: "text-amber-400 bg-amber-400/10 border-amber-400/20",    icon: Clock },
  ASSIGNED:   { label: "Assigned",   color: "text-blue-400 bg-blue-400/10 border-blue-400/20",       icon: Truck },
  IN_TRANSIT: { label: "In Transit", color: "text-brand-400 bg-brand-400/10 border-brand-400/20",    icon: Truck },
  DELIVERED:  { label: "Delivered",  color: "text-rwandan-400 bg-rwandan-400/10 border-rwandan-400/20", icon: CheckCircle },
  CANCELLED:  { label: "Cancelled",  color: "text-red-400 bg-red-400/10 border-red-400/20",          icon: XCircle },
};

export default function ShipmentsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockShipments.filter(s =>
    s.tracking.toLowerCase().includes(search.toLowerCase()) ||
    s.origin.toLowerCase().includes(search.toLowerCase()) ||
    s.dest.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">All Shipments</h3>
          <p className="text-slate-500 text-sm mt-1">{mockShipments.length} total shipments across the EAC network</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-safari-500 to-savanna-500 text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg">
          <Plus className="w-4 h-4" />
          New Shipment
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by tracking number, origin or destination..."
          className="w-full bg-slate-900 border border-slate-800 focus:border-safari-500 rounded-xl pl-11 pr-4 py-3 text-white outline-none transition placeholder:text-slate-600 text-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                {["Tracking #", "Route", "Driver", "Date", "Price (RWF)", "Status"].map(h => (
                  <th key={h} className="text-left text-slate-500 font-semibold text-xs uppercase tracking-wider px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filtered.map((s) => {
                const sc = statusConfig[s.status];
                const Icon = sc.icon;
                return (
                  <tr key={s.id} className="hover:bg-slate-800/40 transition-colors group cursor-pointer">
                    <td className="px-6 py-4 font-mono text-brand-400 font-semibold text-xs">{s.tracking}</td>
                    <td className="px-6 py-4">
                      <p className="text-white font-medium text-sm">{s.origin}</p>
                      <p className="text-slate-500 text-xs mt-0.5">→ {s.dest}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{s.driver}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs">{s.date}</td>
                    <td className="px-6 py-4 text-white font-semibold">{s.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${sc.color}`}>
                        <Icon className="w-3 h-3" />
                        {sc.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-600">
              <Package className="w-10 h-10 mx-auto mb-3 opacity-50" />
              <p>No shipments found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
