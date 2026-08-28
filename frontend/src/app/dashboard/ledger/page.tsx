"use client";
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, DollarSign } from "lucide-react";

const transactions = [
  { id: "L-001", type: "ESCROW",  desc: "Cargo escrow held · SR-1724800001-A3X", amount: 850000,  date: "2026-08-28", party: "Uwimana Cargo Ltd." },
  { id: "L-002", type: "PAYOUT",  desc: "Driver payout · SR-1724800003-C9Z",    amount: 1020000, date: "2026-08-27", party: "Jean Mutoni" },
  { id: "L-003", type: "COMMISSION", desc: "Platform commission 15%",            amount: 180000,  date: "2026-08-27", party: "SmartRoute.rw" },
  { id: "L-004", type: "CREDIT",  desc: "Freight charge received",               amount: 420000,  date: "2026-08-27", party: "Kigali Logistics Co." },
  { id: "L-005", type: "DEBIT",   desc: "Toll deduction · Kagitumba",            amount: 15000,   date: "2026-08-28", party: "System" },
  { id: "L-006", type: "PAYOUT",  desc: "Driver payout · SR-1724800005-E5Q",    amount: 824500,  date: "2026-08-26", party: "David Ochieng" },
];

const typeConfig: Record<string, { label: string; color: string; icon: React.ElementType; sign: string }> = {
  ESCROW:     { label: "Escrow",     color: "text-amber-400 bg-amber-400/10 border-amber-400/20",       icon: ArrowDownRight, sign: "-" },
  PAYOUT:     { label: "Payout",     color: "text-blue-400 bg-blue-400/10 border-blue-400/20",          icon: ArrowUpRight,   sign: "-" },
  COMMISSION: { label: "Commission", color: "text-purple-400 bg-purple-400/10 border-purple-400/20",    icon: DollarSign,     sign: "+" },
  CREDIT:     { label: "Credit",     color: "text-rwandan-400 bg-rwandan-400/10 border-rwandan-400/20", icon: TrendingUp,     sign: "+" },
  DEBIT:      { label: "Debit",      color: "text-red-400 bg-red-400/10 border-red-400/20",             icon: TrendingDown,   sign: "-" },
};

const summaryCards = [
  { label: "Total Revenue",  value: "4,290,000", unit: "RWF", color: "text-rwandan-400", icon: TrendingUp },
  { label: "Payouts Made",   value: "1,844,500", unit: "RWF", color: "text-blue-400",    icon: ArrowUpRight },
  { label: "Escrow Held",    value: "850,000",   unit: "RWF", color: "text-amber-400",   icon: DollarSign },
  { label: "Net Commission", value: "180,000",   unit: "RWF", color: "text-purple-400",  icon: TrendingDown },
];

export default function LedgerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white">Financial Ledger</h3>
        <p className="text-slate-500 text-sm mt-1">Double-entry accounting for all EAC logistics transactions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {summaryCards.map((c, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden group hover:border-slate-700 transition-all">
            <div className={`absolute top-0 right-0 w-20 h-20 blur-2xl rounded-full opacity-10 group-hover:opacity-20 transition ${c.color.replace("text-", "bg-")}`} />
            <c.icon className={`w-6 h-6 ${c.color} mb-3`} />
            <p className={`text-2xl font-black ${c.color}`}>{c.value}</p>
            <p className="text-slate-500 text-xs mt-1 font-semibold">{c.label} <span className="text-slate-600">{c.unit}</span></p>
          </div>
        ))}
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h4 className="text-white font-bold">Recent Transactions</h4>
          <button className="text-safari-400 text-sm font-semibold hover:text-safari-300 transition">Export CSV →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                {["ID", "Description", "Party", "Date", "Type", "Amount (RWF)"].map(h => (
                  <th key={h} className="text-left text-slate-500 font-semibold text-xs uppercase tracking-wider px-6 py-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {transactions.map((t) => {
                const tc = typeConfig[t.type];
                const Icon = tc.icon;
                const isPositive = tc.sign === "+";
                return (
                  <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4 font-mono text-slate-500 text-xs">{t.id}</td>
                    <td className="px-6 py-4 text-slate-300 text-sm max-w-xs">{t.desc}</td>
                    <td className="px-6 py-4 text-slate-400 text-xs">{t.party}</td>
                    <td className="px-6 py-4 text-slate-500 text-xs">{t.date}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${tc.color}`}>
                        <Icon className="w-3 h-3" />{tc.label}
                      </span>
                    </td>
                    <td className={`px-6 py-4 font-black text-sm ${isPositive ? "text-rwandan-400" : "text-red-400"}`}>
                      {tc.sign}{t.amount.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
