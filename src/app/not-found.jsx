"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { FiArrowLeft, FiShoppingBag } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#0A1628] px-4 py-16 text-[#F5F0E6]">
      {/* Soft glow blobs */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[#1E2A44]/60 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#1E2A44] bg-gradient-to-br from-[#0B1A2E] to-[#132038] p-8 text-center shadow-2xl shadow-black/40 sm:p-12"
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1E2A44] bg-[#0A1628]/80 p-2.5 shadow-lg"
        >
          <Image
            src="/logo.png"
            alt="Fatiha Burka House"
            width={48}
            height={48}
            className="h-full w-full object-contain"
          />
        </motion.div>

        <span className="inline-flex rounded-full border border-[#C9B896]/30 bg-[#C9B896]/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-[#C9B896] uppercase">
          Error 404
        </span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="mt-4 font-serif text-6xl font-medium tracking-tight text-[#C9B896] sm:text-7xl"
        >
          404
        </motion.h1>

        <h2 className="mt-3 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-3xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#F5F0E6]/70">
          The page you are looking for might have been moved, removed, or is
          temporarily unavailable. Let&apos;s guide you back to our collection.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/">
            <motion.span
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9B896] px-6 py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition-colors hover:bg-[#d4c4a8] sm:w-auto"
            >
              <FiArrowLeft className="h-4 w-4" />
              Back to Home
            </motion.span>
          </Link>

          <Link href="/products">
            <motion.span
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1E2A44] bg-[#0A1628]/70 px-6 py-3 text-sm font-medium text-[#F5F0E6] transition hover:border-[#C9B896]/40 hover:text-[#C9B896] sm:w-auto"
            >
              <FiShoppingBag className="h-4 w-4 text-[#C9B896]" />
              Browse Shop
            </motion.span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}