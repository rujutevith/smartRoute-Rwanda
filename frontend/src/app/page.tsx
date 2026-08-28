"use client";
import { MapPin, Truck, ShieldCheck, Activity, Globe, Download, Menu, LogIn } from "lucide-react";
import AIChatWidget from "@/components/AIChatWidget";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 relative overflow-hidden font-sans">
      
      {/* Hero Image Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <Image 
          src="/hero-bg.png" 
          alt="East Africa Logistics Truck" 
          fill
          className="object-cover object-center [mask-image:linear-gradient(to_bottom,white,transparent)]"
          priority
        />
      </div>

      {/* East African Themed Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-savanna-900/30 blur-[150px] rounded-full pointer-events-none animate-pulse z-0" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[50%] h-[50%] bg-rwandan-900/30 blur-[130px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-safari-600/10 blur-[100px] rounded-full pointer-events-none z-0" />

      {/* Header / Nav */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-safari-500 to-savanna-500 rounded-xl flex items-center justify-center shadow-lg shadow-safari-500/20">
            <Truck className="w-5 h-5 text-slate-900" />
          </div>
          <div>
            <span className="text-xl font-black text-white tracking-tight">SmartRoute</span>
            <span className="text-sm font-semibold text-safari-400 ml-1">.rw</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1 justify-center">
          <ul className="flex items-center gap-8 text-sm font-bold text-slate-300">
            <li><a href="#features" className="hover:text-white transition">Features</a></li>
            <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="#requirements" className="hover:text-white transition">Requirements</a></li>
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a href="/login" className="hidden md:flex items-center gap-2 text-sm font-bold text-slate-950 bg-white hover:bg-slate-200 px-5 py-2.5 rounded-full transition-all shadow-md">
            <LogIn className="w-4 h-4" /> Sign In
          </a>
          <button className="md:hidden text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="z-10 max-w-6xl w-full flex flex-col items-center justify-center px-4 pt-40 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-safari-500/10 border border-safari-500/30 text-safari-400 mb-8 backdrop-blur-sm animate-pulse shadow-[0_0_15px_-3px_rgba(250,204,21,0.3)]">
          <Activity className="w-4 h-4" />
          <span className="text-sm font-bold tracking-widest uppercase">Live Fleet Tracking Across East Africa</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 mb-6 leading-tight drop-shadow-sm">
          Next-Gen Logistics for <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-rwandan-400 via-safari-400 to-savanna-400">The Modern Savanna</span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-3xl mx-auto font-light leading-relaxed">
          Enterprise-grade geospatial routing, real-time fleet telemetry, and automated dispatch ledgers bridging Kigali to the rest of the East African Community (EAC).
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-24 w-full sm:w-auto mt-4">
          <a href="/login" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-950 font-black text-lg transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.4)] hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.6)] hover:scale-105 active:scale-95 flex justify-center items-center gap-3">
            <LogIn className="w-5 h-5" />
            Sign in to Dashboard
          </a>
          <a href="#features" className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 font-bold text-lg transition-all backdrop-blur-md hover:scale-105 active:scale-95 flex justify-center items-center gap-3 shadow-lg">
            <Globe className="w-5 h-5 text-safari-400" />
            Explore Features
          </a>
        </div>

        {/* High-Resolution Interactive Image Section */}
        <div className="w-full max-w-5xl mx-auto mb-32 relative group perspective">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10 rounded-2xl pointer-events-none" />
          <div className="absolute -inset-4 bg-gradient-to-r from-safari-500 via-savanna-500 to-rwandan-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 rounded-[2rem]" />
          
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-x-2">
            <Image 
              src="/dashboard-bg.png" 
              alt="Logistics Dashboard East Africa" 
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

        <div id="features" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full text-left mb-24">
          {[
            { title: "Live Telemetry", icon: Activity, desc: "High-frequency GPS tracking across borders with Redis Geo indexing.", color: "text-safari-400", bg: "bg-safari-500/20", border: "border-safari-500/30" },
            { title: "Smart Geofencing", icon: MapPin, desc: "Automated triggers upon entering Gatuna Border or Kigali Hub.", color: "text-rwandan-400", bg: "bg-rwandan-500/20", border: "border-rwandan-500/30" },
            { title: "Fleet Dispatch", icon: Truck, desc: "Intelligent proximity matching and automated EAC cross-border assignments.", color: "text-savanna-400", bg: "bg-savanna-500/20", border: "border-savanna-500/30" },
            { title: "Secure Ledgers", icon: ShieldCheck, desc: "Double-entry accounting, MoMo Pay, and automated escrow in multiple currencies.", color: "text-cyan-400", bg: "bg-cyan-500/20", border: "border-cyan-500/30" },
          ].map((feature, i) => (
            <div key={i} className={`bg-slate-900/50 p-6 rounded-2xl border border-slate-800 hover:${feature.border} transition-all duration-300 shadow-xl hover:shadow-[0_0_20px_-5px_rgba(0,0,0,0.5)] group backdrop-blur-md relative overflow-hidden`}>
              <div className={`absolute top-0 right-0 w-32 h-32 ${feature.bg} rounded-full blur-3xl opacity-20 group-hover:opacity-100 transition-opacity`} />
              <div className={`w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 ${feature.bg} transition-all duration-300 border border-slate-700 group-hover:${feature.border}`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Download Section */}
      <div className="w-full bg-gradient-to-b from-slate-900/50 to-slate-950 border-t border-slate-800/50 py-24">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Take the power with you.</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md mx-auto md:mx-0">
              Download the SmartRoute app for drivers and cargo owners. Get real-time alerts, manage shipments, and update proof of delivery on the go.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <button className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl transition-all border border-slate-700 hover:border-slate-500">
                <Download className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Download on the</div>
                  <div className="text-lg font-semibold leading-tight">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 rounded-xl transition-all border border-slate-700 hover:border-slate-500">
                <Download className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Get it on</div>
                  <div className="text-lg font-semibold leading-tight">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="flex-1 w-full flex justify-center">
             {/* Abstract Mockup Representation */}
             <div className="relative w-64 h-[500px] bg-slate-800 rounded-[3rem] border-8 border-slate-700 shadow-2xl overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 w-32 h-6 bg-slate-700 rounded-b-2xl" />
                <div className="text-slate-500 text-center p-6">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-brand-500/50" />
                  <p className="font-semibold text-lg">SmartRoute Mobile</p>
                  <p className="text-sm">Interactive App Preview</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Real AI Chat Widget */}
      <AIChatWidget />
    </main>
  );
}
