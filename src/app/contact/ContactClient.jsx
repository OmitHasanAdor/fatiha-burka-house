"use client";

import { useState } from "react";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiClock,
  FiMessageCircle,
  FiUser,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "8801963643053";
const PHONE_DISPLAY = "+88 01627-260060";
const PHONE_TEL = "+8801627260060";
const WHATSAPP_DISPLAY = "+88 01963-643053";
const EMAIL = "fatiha.burka.house@gmail.com";
const ADDRESS =
  "Shop No. 12, Hazi Abdur Rahman Super Market, Signboard, National University, Gazipur";

export default function ContactClient() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      toast.error("Name and message are required");
      return;
    }
    if (!form.email.trim() && !form.phone.trim()) {
      toast.error("Provide email or phone so we can reply");
      return;
    }

    setLoading(true);

    try {
      const text = [
        `Name: ${form.name}`,
        form.phone ? `Phone: ${form.phone}` : "",
        form.email ? `Email: ${form.email}` : "",
        form.subject ? `Subject: ${form.subject}` : "",
        "",
        form.message,
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
      toast.success("Opening WhatsApp…");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none transition focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/20";

  return (
    <div className="min-h-screen bg-[#0A1628] pb-16">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            Get in touch
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-wide text-[#F5F0E6] sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#F5F0E6]/55">
            Questions about sizing, orders, or our collection? Message us —
            we usually reply within a few hours.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Info */}
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FiUser className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">
                    Md. Shakil Hossain
                  </p>
                  <p className="mt-0.5 text-xs text-[#F5F0E6]/50">Proprietor</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FaWhatsapp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">WhatsApp</p>
                  <a
                    href={`https://wa.me/${WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-[#F5F0E6]/60 hover:text-[#C9B896]"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FiPhone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">Phone</p>
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="mt-1 block text-sm text-[#F5F0E6]/60 hover:text-[#C9B896]"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FiMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">Email</p>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="mt-1 block break-all text-sm text-[#F5F0E6]/60 hover:text-[#C9B896]"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FiMapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">Shop address</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#F5F0E6]/60">
                    {ADDRESS}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
                  <FiClock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">Support hours</p>
                  <p className="mt-1 text-sm text-[#F5F0E6]/60">
                    Sat–Thu · 10:00 AM – 8:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C9B896]/25 bg-[#C9B896]/5 p-5">
              <div className="flex items-start gap-3">
                <FiMessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C9B896]" />
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">Delivery</p>
                  <p className="mt-1 text-sm text-[#F5F0E6]/60">
                    Inside Dhaka ৳80 · Outside Dhaka ৳150 · Cash on delivery
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-8 lg:col-span-3"
          >
            <h2 className="text-lg font-medium text-[#F5F0E6]">Send a message</h2>
            <p className="mt-1 text-sm text-[#F5F0E6]/50">
              Opens WhatsApp with your message ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Phone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="01XXXXXXXXX"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                  Subject
                </label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                  placeholder="Order, sizing, wholesale…"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  required
                  rows={5}
                  placeholder="How can we help?"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9B896] py-3.5 text-sm font-semibold text-[#0A1628] shadow-lg transition hover:bg-[#d4c4a8] disabled:opacity-60 sm:w-auto sm:px-8"
              >
                <FiSend className="h-4 w-4" />
                {loading ? "Opening…" : "Send via WhatsApp"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}