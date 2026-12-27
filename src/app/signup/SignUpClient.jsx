"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import {
  FiMail,
  FiLock,
  FiUser,
  FiPhone,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import { authClient } from "@/lib/auth-client";

export default function SignUpClient() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const password = String(formData.get("password") || "");

      if (!name || !email || !password) {
        toast.error("Name, email and password required");
        setLoading(false);
        return;
      }
      if (password.length < 8) {
        toast.error("Password must be at least 8 characters");
        setLoading(false);
        return;
      }

      // Better Auth — only send fields your auth config allows
      const payload = {
        name,
        email,
        password,
      };

      // phone jodi auth additionalFields e thake
      if (phone) {
        payload.phone = phone;
      }

      const result = await authClient.signUp.email(payload);

      // Different better-auth versions return slightly different shapes
      const authError = result?.error;

      if (authError) {
        const msg =
          authError.message ||
          authError.statusText ||
          "Sign up failed";
        console.error("Sign up error:", authError);
        setError(msg);
        toast.error(msg);
        return;
      }

      toast.success("Account created");
      // Auto session hole home; na hole signin
      router.push("/signin");
      router.refresh();
    } catch (err) {
      console.error("Sign up exception:", err);
      const msg = err?.message || "Sign up failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E]/80 py-3 pl-10 pr-4 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none transition focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/25";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A1628]">
      <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-[#1E2A44]/50 blur-3xl" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md"
        >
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
              Create Account
            </h2>
            <p className="mt-1.5 text-sm text-[#F5F0E6]/55">
              Join Fatiha — grace in every fold
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.45 }}
            className="rounded-3xl border border-[#1E2A44] bg-[#0B1A2E]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
                  {error}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#F5F0E6]/80">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                  <input
                    type="text"
                    name="name"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#F5F0E6]/80">
                  Email
                </label>
                <div className="relative">
                  <FiMail className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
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
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="01XXXXXXXXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#F5F0E6]/80">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute top-1/2 right-3.5 -translate-y-1/2 text-[#C9B896] transition hover:text-[#F5F0E6]"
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
                className="mt-2 w-full rounded-xl bg-[#C9B896] py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition hover:bg-[#d4c4a8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-sm text-[#F5F0E6]/50">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="font-medium text-[#C9B896] hover:underline"
              >
                Sign In
              </Link>
            </p>
          </motion.div>

          <p className="mt-6 text-center text-xs text-[#F5F0E6]/35">
            <Link href="/" className="transition hover:text-[#C9B896]">
              ← Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}