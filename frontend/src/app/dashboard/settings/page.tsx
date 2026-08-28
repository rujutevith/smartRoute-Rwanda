"use client";
import { User, Shield, Bell, Globe, Smartphone } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h3 className="text-xl font-bold text-white">Settings</h3>
        <p className="text-slate-500 text-sm mt-1">Manage your account, notifications, and platform preferences.</p>
      </div>

      {[
        {
          title: "Account Information", icon: User,
          fields: [
            { label: "Full Name", value: "Admin User", type: "text" },
            { label: "Email Address", value: "admin@smartroute.rw", type: "email" },
            { label: "Phone Number", value: "+250 788 000 001", type: "tel" },
          ]
        },
        {
          title: "Security", icon: Shield,
          fields: [
            { label: "Current Password", value: "", type: "password" },
            { label: "New Password", value: "", type: "password" },
            { label: "Confirm New Password", value: "", type: "password" },
          ]
        },
      ].map((section, si) => (
        <div key={si} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
            <section.icon className="w-5 h-5 text-safari-400" />
            <h4 className="text-white font-bold">{section.title}</h4>
          </div>
          <div className="p-6 space-y-4">
            {section.fields.map((f, fi) => (
              <div key={fi}>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">{f.label}</label>
                <input
                  type={f.type}
                  defaultValue={f.value}
                  placeholder={f.type === "password" ? "••••••••" : ""}
                  className="w-full bg-slate-800 border border-slate-700 focus:border-safari-500 text-white rounded-xl px-4 py-3 outline-none transition placeholder:text-slate-600 text-sm"
                />
              </div>
            ))}
            <button className="mt-2 px-6 py-2.5 bg-gradient-to-r from-safari-500 to-savanna-500 text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform text-sm">
              Save Changes
            </button>
          </div>
        </div>
      ))}

      {/* Notifications */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
          <Bell className="w-5 h-5 text-safari-400" />
          <h4 className="text-white font-bold">Notifications</h4>
        </div>
        <div className="p-6 space-y-4">
          {[
            { label: "Geofence Alerts", desc: "Get notified when vehicles enter/exit zones" },
            { label: "New Shipment Requests", desc: "Alerts for new cargo owner requests" },
            { label: "Payment Confirmations", desc: "MTN MoMo & Airtel Money confirmations" },
            { label: "Driver Offline Alerts", desc: "Alert when a driver goes offline mid-trip" },
          ].map((n, ni) => (
            <div key={ni} className="flex items-center justify-between">
              <div>
                <p className="text-white text-sm font-semibold">{n.label}</p>
                <p className="text-slate-500 text-xs mt-0.5">{n.desc}</p>
              </div>
              <button className="relative w-12 h-6 bg-safari-500 rounded-full transition-colors flex-shrink-0">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Language */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-3">
          <Globe className="w-5 h-5 text-safari-400" />
          <h4 className="text-white font-bold">Language & Region</h4>
        </div>
        <div className="p-6">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Interface Language</label>
          <select className="bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 outline-none transition w-full text-sm cursor-pointer">
            <option value="en">🇬🇧 English</option>
            <option value="fr">🇫🇷 Français</option>
            <option value="rw">🇷🇼 Kinyarwanda</option>
            <option value="sw">🇹🇿 Kiswahili</option>
          </select>
        </div>
      </div>
    </div>
  );
}
