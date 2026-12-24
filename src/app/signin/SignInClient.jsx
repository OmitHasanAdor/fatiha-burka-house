"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { authClient } from "@/lib/auth-client"; // tomar path

export default function SignInClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Email and password required");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (error) {
        toast.error(error.message || "Sign in failed");
        return;
      }

      // Role: session user theke
      const role =
        data?.user?.role ||
        data?.session?.user?.role ||
        "buyer";

      toast.success("Welcome back");

      if (role === "admin") {
        router.push("/dashboard/admin");
      } else {
        router.push("/dashboard/buyer");
      }
      router.refresh();
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const input =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] px-4 py-3 text-sm text-[#F5F0E6] outline-none placeholder:text-[#F5F0E6]/35 focus:border-[#C9B896]/50";

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#0A1628] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
          Account
        </p>
        <h1 className="mt-2 font-serif text-2xl text-[#F5F0E6]">Sign in</h1>
        <p className="mt-1 text-sm text-[#F5F0E6]/50">
          Admin panel or your account dashboard.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
              Password
            </label>
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${input} pr-11`}
                placeholder="••••••••"
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5F0E6]/45"
                aria-label={show ? "Hide password" : "Show password"}
              >
                {show ? (
                  <FiEyeOff className="h-4 w-4" />
                ) : (
                  <FiEye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#C9B896] py-3 text-sm font-semibold text-[#0A1628] disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#F5F0E6]/50">
          No account?{" "}
          <Link href="/signup" className="text-[#C9B896] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}