"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  FiFacebook,
  FiInstagram,
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiArrowUp,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop Collection", href: "/products" },
  { name: "Wishlist", href: "/wishlist" },
  { name: "Cart", href: "/cart" },
  { name: "Contact", href: "/contact" },
];

const collections = [
  { name: "Elegant Burkhas", href: "/products?category=burka" },
  { name: "Modest Abayas", href: "/products?category=abaya" },
  { name: "Hijab & Scarves", href: "/products?category=hijab" },
  { name: "Complete Outfits", href: "/products?category=outfit" },
  { name: "New Arrivals", href: "/products?sort=newest" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#1E2A44] bg-[#0A1628] text-[#F5F0E6]">
      {/* Banner-style soft ambient glow blobs */}
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#C9B896]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-[#1E2A44]/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        {/* Top Highlight Banner Card (Matching Hero Banner style) */}
        <div className="relative mb-14 overflow-hidden rounded-3xl border border-[#1E2A44] bg-gradient-to-r from-[#0B1A2E] to-[#132038] p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#C9B896]/10 blur-2xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="mb-3 inline-flex rounded-full border border-[#C9B896]/30 bg-[#C9B896]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#C9B896] backdrop-blur-sm">
                Grace in Every Fold
              </span>
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#F5F0E6] sm:text-3xl">
                Discover Timeless Modest Fashion
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F0E6]/70">
                Crafted with lightweight, breathable fabrics for everyday comfort
                and special occasions — delivered right to your doorstep.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/products">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C9B896] px-6 py-3 text-sm font-semibold text-[#0A1628] shadow-lg shadow-black/30 transition-colors hover:bg-[#d4c4a8]"
                >
                  Explore Collection
                  <FiArrowRight className="h-4 w-4" />
                </motion.span>
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1E2A44] bg-[#0A1628]/70 px-5 py-3 text-sm font-medium text-[#F5F0E6]/85 backdrop-blur-md transition hover:border-[#C9B896]/40 hover:text-[#C9B896]"
              >
                Custom Order
              </Link>
            </div>
          </div>
        </div>

        {/* Main 4-Column Links Grid */}
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand Column (Matches Navbar Logo) */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <span className="font-serif text-2xl tracking-wider text-[#F5F0E6] transition group-hover:text-white">
                FATIHA
              </span>
              <span className="block text-[9px] tracking-[0.25em] text-[#C9B896] uppercase -mt-0.5">
                Burka House
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-[#F5F0E6]/65">
              Soft layers, pure elegance. Designed for the modern woman who
              values grace, comfort, and refined coverage.
            </p>

            {/* Social Buttons (Matches Navbar iconBtn) */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:bg-[#132038] hover:text-[#C9B896]"
              >
                <FiFacebook className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:bg-[#132038] hover:text-[#C9B896]"
              >
                <FiInstagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/8801700000000"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:bg-[#132038] hover:text-[#C9B896]"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F5F0E6]/70 transition hover:translate-x-1 hover:text-[#C9B896]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5">
              {collections.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-[#F5F0E6]/70 transition hover:translate-x-1 hover:text-[#C9B896]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Delivery Info */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5F0E6]/70">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
                <span>Dhaka, Bangladesh (Nationwide Home Delivery)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FiPhone className="h-4 w-4 shrink-0 text-[#C9B896]" />
                <a
                  href="tel:+8801700000000"
                  className="transition hover:text-[#F5F0E6]"
                >
                  +880 1700-000000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <FiMail className="h-4 w-4 shrink-0 text-[#C9B896]" />
                <a
                  href="mailto:support@fatihaburkahouse.com"
                  className="transition hover:text-[#F5F0E6]"
                >
                  support@fatihaburkahouse.com
                </a>
              </li>
            </ul>

            <div className="mt-5 rounded-2xl border border-[#C9B896]/25 bg-[#0B1A2E]/80 px-4 py-3 backdrop-blur-md">
              <p className="text-xs leading-relaxed text-[#F5F0E6]/80">
                <span className="font-semibold text-[#C9B896]">
                  Cash on Delivery
                </span>{" "}
                available across all 64 districts in Bangladesh.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#1E2A44] pt-6 text-xs text-[#F5F0E6]/50 sm:flex-row">
          <p>
            &copy; {currentYear}{" "}
            <span className="font-medium text-[#F5F0E6]/80">
              Fatiha Burka House
            </span>
            . All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#C9B896]"
            >
              Privacy Policy
            </Link>
            <span className="text-[#1E2A44]">•</span>
            <Link href="/terms" className="transition hover:text-[#C9B896]">
              Terms & Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:text-[#C9B896]"
            >
              <FiArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}