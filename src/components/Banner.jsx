"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";

const slides = [
  {
    id: 1,
    title: "Elegant Burkhas",
    subtitle: "Grace in every fold",
    description:
      "Discover premium burkhas crafted for comfort and timeless elegance — perfect for everyday and special moments.",
    cta: "Shop Collection",
    href: "/products",
    badge: "New Arrival",
    // Replace with your product images in /public
    productImg: "/banner-burka-1.png",
    accentImg: "/banner-accent-1.png",
  },
  {
    id: 2,
    title: "Modest & Refined",
    subtitle: "Soft layers, pure elegance",
    description:
      "Lightweight fabrics in deep navy and soft ivory — designed for the modern woman who values grace and coverage.",
    cta: "Explore Now",
    href: "/products",
    badge: "Best Seller",
    productImg: "/banner-burka-2.png",
    accentImg: "/banner-accent-2.png",
  },
  {
    id: 3,
    title: "Complete Modest Looks",
    subtitle: "One set, full elegance",
    description:
      "Coordinated modest outfits designed for women who love refined, covered style with effortless beauty.",
    cta: "View Outfits",
    href: "/products",
    badge: "Featured",
    productImg: "/banner-burka-3.png",
    accentImg: "/banner-accent-3.png",
  },
];

const Banner = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir) => {
    setIndex((prev) =>
      dir === "next"
        ? (prev + 1) % slides.length
        : (prev - 1 + slides.length) % slides.length
    );
  };

  const slide = slides[index];

  return (
    <section className="relative overflow-hidden bg-[#0A1628]">
      {/* Soft glow blobs */}
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-[#1E2A44]/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-[#1E2A44] bg-gradient-to-r from-[#0B1A2E] to-[#132038] shadow-2xl shadow-black/40">
          <div className="grid min-h-[420px] grid-cols-1 lg:min-h-[520px] lg:grid-cols-2">
            {/* Text side */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <span className="mb-4 inline-flex rounded-full border border-[#C9B896]/30 bg-[#C9B896]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#C9B896] backdrop-blur-sm">
                    {slide.badge}
                  </span>

                  <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[#C9B896]">
                    {slide.subtitle}
                  </p>

                  <h1 className="font-serif text-3xl font-medium leading-tight tracking-tight text-[#F5F0E6] sm:text-4xl lg:text-5xl">
                    {slide.title}
                  </h1>

                  <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F5F0E6]/70 sm:text-base">
                    {slide.description}
                  </p>

                  <Link href={slide.href} className="mt-8 inline-flex">
                    <motion.span
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#C9B896] px-6 py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition-colors hover:bg-[#d4c4a8]"
                    >
                      {slide.cta}
                      <FiArrowRight className="h-4 w-4" />
                    </motion.span>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Dots + arrows */}
              <div className="mt-10 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {slides.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === index
                          ? "w-8 bg-[#C9B896]"
                          : "w-2 bg-[#F5F0E6]/25 hover:bg-[#F5F0E6]/50"
                      }`}
                    />
                  ))}
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => go("prev")}
                    aria-label="Previous slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:text-[#C9B896]"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go("next")}
                    aria-label="Next slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:text-[#C9B896]"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop visual */}
            <div className="relative hidden min-h-[360px] overflow-hidden lg:block">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 0.96, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 1.03, x: -16 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 bg-gradient-to-br from-[#0B1A2E] via-[#132038] to-[#1E2A44]"
                >
                  {/* Soft decorative circles */}
                  <div className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-[#C9B896]/10 blur-2xl" />
                  <div className="absolute bottom-10 left-10 h-32 w-32 rounded-full bg-[#C9B896]/5 blur-2xl" />

                  <motion.div
                    className="absolute inset-0 z-10 flex items-center justify-center px-6 py-8"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.5 }}
                  >
                    <div className="relative h-[90%] w-full max-w-[340px]">
                      {/* Product image — replace paths when you have assets */}
                      <Image
                        src={slide.productImg}
                        alt={slide.title}
                        fill
                        priority
                        className="object-contain drop-shadow-2xl"
                        sizes="340px"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  </motion.div>

                  <div className="absolute bottom-5 right-5 z-30 rounded-2xl border border-[#C9B896]/25 bg-[#0A1628]/60 px-4 py-2 text-xs font-medium tracking-wide text-[#F5F0E6] backdrop-blur-md">
                    Fatiha Collection
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile visual */}
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-b from-[#132038] to-[#0B1A2E] lg:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="relative h-56 w-full max-w-[260px]"
                >
                  <Image
                    src={slide.productImg}
                    alt={slide.title}
                    fill
                    className="object-contain drop-shadow-xl"
                    sizes="260px"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 right-4 rounded-xl border border-[#C9B896]/25 bg-[#0A1628]/70 px-3 py-1.5 text-[10px] font-medium tracking-wide text-[#F5F0E6] backdrop-blur-md">
                Fatiha Collection
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;