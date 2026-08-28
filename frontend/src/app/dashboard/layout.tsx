"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Truck, Users, CreditCard, Settings, LogOut, Bell, Map, Menu, X } from "lucide-react";
import { clearAuth, getUser } from "@/lib/api";

const navItems = [
  { name: "Live Map", href: "/dashboard", icon: Map },
  { name: "Shipments", href: "/dashboard/shipments", icon: Truck },
  { name: "Drivers", href: "/dashboard/drivers", icon: Users },
  { name: "Ledger", href: "/dashboard/ledger", icon: CreditCard },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setUser(getUser());
    setMounted(true);
  }, []);

  const handleSignOut = () => {
    clearAuth();
    window.location.href = "/";
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-300 font-sans overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed md:static inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}>
        <div>
          {/* Logo */}
          <div className="h-20 flex items-center px-6 border-b border-slate-800">
            <div className="w-9 h-9 bg-gradient-to-tr from-safari-500 to-savanna-500 rounded-xl flex items-center justify-center mr-3 shadow-md">
              <Truck className="w-5 h-5 text-slate-900" />
            </div>
            <div>
              <span className="text-base font-black text-white">SmartRoute</span>
              <p className="text-[10px] text-slate-500 tracking-widest uppercase font-semibold">.rw Platform</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="mt-6 px-3 space-y-1">
            {navItems.map((item) => {
              const isActive = item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all group ${
                    isActive
                      ? "bg-safari-500/10 text-safari-400 border border-safari-500/20 shadow-[0_0_15px_-3px_rgba(250,204,21,0.2)]"
                      : "hover:bg-slate-800 hover:text-white text-slate-400"
                  }`}
                >
                  <item.icon className={`w-5 h-5 mr-3 flex-shrink-0 ${isActive ? "text-safari-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                  <span className="font-semibold text-sm">{item.name}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 bg-safari-400 rounded-full" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: User + Signout */}
        <div className="p-3 border-t border-slate-800 space-y-2">
          {mounted && user && (
            <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-safari-500 to-savanna-500 flex items-center justify-center text-xs font-black text-slate-900 flex-shrink-0">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <div className="min-w-0">
                <p className="text-white text-xs font-bold truncate">{user.name}</p>
                <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold truncate">{user.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleSignOut}
            className="w-full flex items-center px-4 py-3 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all text-slate-500 group"
          >
            <LogOut className="w-5 h-5 mr-3 group-hover:text-red-400" />
            <span className="font-semibold text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4 sm:px-8 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden text-slate-400 hover:text-white p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-xl sm:text-2xl font-bold text-white truncate">
              {navItems.find(i => (i.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(i.href)))?.name || "Dashboard"}
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <button className="relative text-slate-400 hover:text-white transition">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-savanna-500 rounded-full border-2 border-slate-900 text-[9px] font-black text-slate-900 flex items-center justify-center">3</span>
            </button>
            <div className="flex items-center gap-3">
              {mounted && (
                <>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-safari-500 to-savanna-500 p-0.5">
                    <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-white">{user?.name?.charAt(0).toUpperCase() || "A"}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white leading-none hidden sm:block">{user?.name || "Admin User"}</p>
                    <p className="text-xs text-safari-400 mt-1 font-semibold uppercase tracking-wider hidden sm:block">{user?.role || "Admin"}</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-950 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
