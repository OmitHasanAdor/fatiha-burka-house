"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FiLock, FiLogIn, FiHome } from "react-icons/fi";

export default function UnauthorizedPage() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#0A1628] px-4 py-16 text-[#F5F0E6]">
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-10 h-80 w-80 rounded-full bg-[#1E2A44]/60 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#1E2A44] bg-gradient-to-br from-[#0B1A2E] to-[#132038] p-8 text-center shadow-2xl shadow-black/40 sm:p-12"
      >
        {/* Logo + Lock badge */}
        <div className="relative mx-auto mb-6 w-fit">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1E2A44] bg-[#0A1628]/80 p-2.5 shadow-lg"
          >
            <Image
              src="/logo.png"
              alt="Fatiha Burka House"
              width={48}
              height={48}
              className="h-full w-full object-contain"
            />
          </motion.div>

          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.25, type: "spring", stiffness: 300 }}
            className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#C9B896]/40 bg-[#0B1A2E] text-[#C9B896] shadow-md"
          >
            <FiLock className="h-3.5 w-3.5" />
          </motion.span>
        </div>

        <span className="inline-flex rounded-full border border-[#C9B896]/30 bg-[#C9B896]/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-[#C9B896] uppercase">
          Access Restricted • 401
        </span>

        <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#F5F0E6] sm:text-4xl">
          Unauthorized Access
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F5F0E6]/70">
          You don&apos;t have permission to view this page. Please sign in with
          an authorized account or return to the storefront.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/signin">
            <motion.span
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9B896] px-6 py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition-colors hover:bg-[#d4c4a8] sm:w-auto"
            >
              <FiLogIn className="h-4 w-4" />
              Sign In
            </motion.span>
          </Link>

          <Link href="/">
            <motion.span
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1E2A44] bg-[#0A1628]/70 px-6 py-3 text-sm font-medium text-[#F5F0E6] transition hover:border-[#C9B896]/40 hover:text-[#C9B896] sm:w-auto"
            >
              <FiHome className="h-4 w-4 text-[#C9B896]" />
              Go Home
            </motion.span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}