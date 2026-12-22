"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    q: "Do you offer cash on delivery?",
    a: "Yes. All orders are cash on delivery (COD). Pay when your parcel arrives.",
  },
  {
    q: "What are the delivery charges?",
    a: "Inside Dhaka ৳80. Outside Dhaka ৳150.",
  },
  {
    q: "How do I choose the right size?",
    a: "Each product page has length sizes (M, L, XL, XXL) and a size guide. Still unsure? Message us on WhatsApp with your height and we will help.",
  },
  {
    q: "Can I visit the shop?",
    a: "Yes. Shop No. 12, Hazi Abdur Rahman Super Market, Signboard, National University, Gazipur. Proprietor: Md. Shakil Hossain.",
  },
  {
    q: "How do I place an order online?",
    a: "Browse products, add to cart, go to checkout, enter your name, phone and address, choose Dhaka or outside, then place the order. No account required.",
  },
  {
    q: "How can I contact you?",
    a: "WhatsApp +88 01963-643053, phone +88 01627-260060, or email fatiha.burka.house@gmail.com.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="border-t border-[#1E2A44] bg-[#0B1A2E] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            FAQ
          </p>
          <h2 className="mt-3 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-10 space-y-2">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-[#1E2A44] bg-[#0A1628]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:px-5"
                >
                  <span className="text-sm font-medium text-[#F5F0E6] sm:text-base">
                    {item.q}
                  </span>
                  <FiChevronDown
                    className={`h-5 w-5 shrink-0 text-[#C9B896] transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#1E2A44] px-4 pb-4 pt-3 sm:px-5">
                    <p className="text-sm leading-relaxed text-[#F5F0E6]/60">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}