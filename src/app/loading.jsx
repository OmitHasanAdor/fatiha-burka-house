"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function Loading() {
  return (
    <div className="relative flex min-h-[80vh] w-full flex-col items-center justify-center overflow-hidden bg-[#0A1628] px-4 text-[#F5F0E6]">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />

      <div className="relative flex flex-col items-center">
        {/* Rotating gold ring around logo */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2.6, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-[#1E2A44] border-t-[#C9B896]"
          />

          <motion.div
            animate={{ scale: [0.96, 1.03, 0.96] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#1E2A44] bg-[#0B1A2E] p-3 shadow-xl"
          >
            <Image
              src="/logo.png"
              alt="Fatiha Burka House"
              width={64}
              height={64}
              priority
              className="h-full w-full object-contain"
            />
          </motion.div>
        </div>

        {/* Brand & loading text */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="font-serif text-lg tracking-wider text-[#F5F0E6]">
            FATIHA
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[#C9B896]">
            Loading Elegance...
          </p>
        </motion.div>

        {/* Animated dots bar */}
        <div className="mt-4 flex items-center gap-1.5">
          {[0, 1, 2].map((dot) => (
            <motion.span
              key={dot}
              animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.1,
                delay: dot * 0.18,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1.5 rounded-full bg-[#C9B896]"
            />
          ))}
        </div>
      </div>
    </div>
  );
}