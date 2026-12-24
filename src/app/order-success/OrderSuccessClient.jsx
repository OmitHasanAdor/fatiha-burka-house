"use client";

import Link from "next/link";
import { FiCheckCircle, FiPhone, FiMessageCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "8801963643053";
const PHONE = "+8801627260060";

export default function OrderSuccessClient({ orderId = "" }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#0A1628] px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-6 text-center sm:p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <FiCheckCircle className="h-8 w-8" />
        </div>

        <h1 className="mt-5 font-serif text-2xl text-[#F5F0E6]">
          Order placed
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#F5F0E6]/55">
          Thank you. We received your order and will confirm soon.
          Payment is <span className="text-[#C9B896]">cash on delivery</span>.
        </p>

        {orderId ? (
          <p className="mt-4 rounded-xl border border-[#1E2A44] bg-[#0A1628] px-4 py-3 text-sm text-[#F5F0E6]">
            Order ID:{" "}
            <span className="font-semibold text-[#C9B896]">{orderId}</span>
          </p>
        ) : null}

        <p className="mt-4 text-xs text-[#F5F0E6]/40">
          Save this ID. For updates, message us on WhatsApp with your order ID.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="rounded-xl bg-[#C9B896] px-5 py-2.5 text-sm font-semibold text-[#0A1628]"
          >
            Continue shopping
          </Link>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
              orderId
                ? `Hi, I placed order ${orderId}`
                : "Hi, I just placed an order"
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#1E2A44] px-5 py-2.5 text-sm text-[#F5F0E6] hover:border-[#C9B896]/40"
          >
            <FaWhatsapp className="h-4 w-4 text-[#C9B896]" />
            WhatsApp
          </a>
        </div>

        <div className="mt-6 space-y-1 text-xs text-[#F5F0E6]/45">
          <p className="inline-flex items-center gap-1.5">
            <FiPhone className="h-3.5 w-3.5" />
            <a href={`tel:${PHONE}`} className="hover:text-[#C9B896]">
              +88 01627-260060
            </a>
          </p>
          <p className="inline-flex items-center gap-1.5">
            <FiMessageCircle className="h-3.5 w-3.5" />
            +88 01963-643053
          </p>
        </div>
      </div>
    </div>
  );
}