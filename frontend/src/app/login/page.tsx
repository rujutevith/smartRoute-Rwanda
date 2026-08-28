"use client";
import { useState } from "react";
import { Truck, Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { apiFetch, setAuth } from "@/lib/api";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAuth(data.token, data.user);
      window.location.href = "/dashboard";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Ambient Glow */}
      <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-safari-900/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[20%] w-[40%] h-[40%] bg-rwandan-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-tr from-safari-500 to-savanna-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">SmartRoute</h1>
              <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">.rw Platform</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
          <p className="text-slate-400 mb-8">Sign in to your logistics dashboard.</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-400 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@smartroute.rw"
                required
                className="w-full bg-slate-800 border border-slate-700 focus:border-safari-500 text-white rounded-xl px-4 py-3 outline-none transition-colors placeholder:text-slate-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-400 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-slate-800 border border-slate-700 focus:border-safari-500 text-white rounded-xl px-4 py-3 outline-none transition-colors placeholder:text-slate-600 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-safari-500 to-savanna-500 hover:from-safari-400 hover:to-savanna-400 text-slate-950 font-black text-lg transition-all shadow-[0_0_30px_-5px_rgba(250,204,21,0.4)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              {loading ? "Signing in..." : "Sign in to Dashboard"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              Don&apos;t have an account?{" "}
              <a href="/register" className="text-safari-400 hover:text-safari-300 font-semibold transition-colors">
                Create account →
              </a>
            </p>
          </div>
        </div>

        <p className="text-center text-slate-700 text-xs mt-6">
          © 2026 SmartRoute Rwanda. All rights reserved.
        </p>
      </div>
    </main>
  );
}
