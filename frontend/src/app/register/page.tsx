"use client";
import { useState } from "react";
import { Truck, Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { apiFetch, setAuth } from "@/lib/api";

const ROLES = [
  { value: "DRIVER", label: "Driver" },
  { value: "DISPATCHER", label: "Dispatcher" },
  { value: "CARGO_OWNER", label: "Cargo Owner" },
];

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "DRIVER" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setAuth(data.token, data.user);
      window.location.href = "/dashboard";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-[-20%] right-[10%] w-[50%] h-[50%] bg-rwandan-900/20 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-tr from-rwandan-500 to-brand-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Truck className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">SmartRoute</h1>
              <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">.rw Platform</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">Create account</h2>
          <p className="text-slate-400 mb-8">Join the East African logistics network.</p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {[
              { name: "name", label: "Full Name", type: "text", placeholder: "Jean de Dieu Uwimana" },
              { name: "email", label: "Email Address", type: "email", placeholder: "you@smartroute.rw" },
              { name: "phone", label: "Phone (optional)", type: "tel", placeholder: "+250 7XX XXX XXX" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-semibold text-slate-400 mb-2">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required={field.name !== "phone"}
                  className="w-full bg-slate-800 border border-slate-700 focus:border-rwandan-500 text-white rounded-xl px-4 py-3 outline-none transition-colors placeholder:text-slate-600"
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-semibold text-slate-400 mb-2">Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 focus:border-rwandan-500 text-white rounded-xl px-4 py-3 outline-none transition-colors cursor-pointer"
              >
                {ROLES.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-400 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 8 characters"
                  required
                  className="w-full bg-slate-800 border border-slate-700 focus:border-rwandan-500 text-white rounded-xl px-4 py-3 outline-none transition-colors placeholder:text-slate-600 pr-12"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-rwandan-500 to-brand-500 hover:from-rwandan-400 hover:to-brand-400 text-white font-black text-lg transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-2"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              Already have an account?{" "}
              <a href="/login" className="text-rwandan-400 hover:text-rwandan-300 font-semibold transition-colors">
                Sign in →
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
