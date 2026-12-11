"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { authClient } from "@/lib/auth-client"; // path adjust koro

export default function SignInClient() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    const { data, error: authError } = await authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    });

    setLoading(false);

    if (authError) {
      const msg = authError.message || "Sign in failed";
      setError(msg);
      toast.error(msg);
      return;
    }

    toast.success("Signed in successfully");

    const role = data?.user?.role || "buyer";
    if (role === "admin") {
      router.push("/dashboard/admin");
    } else {
      router.push("/");
    }
    router.refresh();
  };

  const inputClass =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E]/80 py-3 pl-10 pr-4 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none transition focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/25";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A1628]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#1E2A44]/50 blur-3xl" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="mb-8 text-center">
            <Link href="/" className="inline-block">
              <h1 className="font-serif text-3xl tracking-wider text-[#F5F0E6] sm:text-4xl">
                FATIHA
              </h1>
              <p className="mt-0.5 text-[10px] tracking-[0.3em] text-[#C9B896] uppercase">
                Burka House
              </p>
            </Link>
            <h2 className="mt-6 text-xl font-medium text-[#F5F0E6] sm:text-2xl">
              Welcome Back
            </h2>
            <p className="mt-1.5 text-sm text-[#F5F0E6]/55">
              Sign in to your account
            </p>
          </div>

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.45 }}
            className="rounded-3xl border border-[#1E2A44] bg-[#0B1A2E]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-sm text-red-400"
                >
                  {error}
                </motion.p>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#F5F0E6]/80">
                  Email
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#F5F0E6]/80">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={8}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#C9B896] hover:text-[#F5F0E6] transition"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <FiEyeOff className="h-4 w-4" />
                    ) : (
                      <FiEye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#C9B896] py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition hover:bg-[#d4c4a8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign In"}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-[#F5F0E6]/50">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-[#C9B896] hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </motion.div>

          <p className="mt-6 text-center text-xs text-[#F5F0E6]/35">
            <Link href="/" className="hover:text-[#C9B896] transition">
              ← Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}