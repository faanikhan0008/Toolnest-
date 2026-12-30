"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, ShieldCheck, Eye, EyeOff } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed. Please try again.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090714] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10">
            <ShieldCheck className="h-8 w-8 text-purple-400" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            ToolNest Free
          </h1>

          <p className="mt-2 text-sm text-purple-300">
            Secure Admin Portal
          </p>
        </div>

        <div className="rounded-3xl border border-purple-500/20 bg-[#121020] p-7 shadow-2xl shadow-purple-950/30 sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-white">
              Welcome Back
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Enter your admin password to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Admin Password
              </label>

              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-purple-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-purple-500/20 bg-[#090714] py-3.5 pl-12 pr-12 text-white outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:from-purple-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-7 border-t border-white/10 pt-5 text-center">
            <p className="text-xs text-gray-500">
              <LockKeyhole className="mr-1 inline h-3.5 w-3.5" />
              Private Admin Access Only
            </p>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} ToolNest Free. All rights reserved.
        </p>
      </div>
    </main>
  );
}
