"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { loginAdminApi } from "@/lib/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginAdminApi(email, password);
      setSuccess(true);
      setTimeout(() => router.replace("/admin"), 800);
    } catch (err) {
      setError((err as Error).message || "Invalid credentials");
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center bg-[#F7F5F0] bg-cover bg-center bg-no-repeat px-4 text-[#1A1D24]"
      style={{ backgroundImage: "url('/images/admin-login-bg.jpg')" }}
    >
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E6DFD3]/90 bg-white/90 p-8 shadow-xl backdrop-blur-md">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C7024]">
            Platinum Hospitality
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">
            Admin Sign In
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Sign in to manage brands, pages, bookings, and inquiries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {success && (
            <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              Logged in successfully! Redirecting...
            </p>
          )}
          {error && (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Email Address
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 focus-within:border-[#C99A3D] focus-within:bg-white">
              <Mail className="h-4 w-4 text-gray-500 shrink-0" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@platinumhospitality.ae"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Password
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-gray-300 bg-[#FAF8F4] px-3.5 py-2.5 focus-within:border-[#C99A3D] focus-within:bg-white">
              <Lock className="h-4 w-4 text-gray-500 shrink-0" />
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-gray-500 hover:text-gray-800 cursor-pointer shrink-0"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full rounded-xl bg-[#9C7024] py-3 text-sm font-semibold text-white hover:bg-[#825B1A] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {success ? "Logged in!" : loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
