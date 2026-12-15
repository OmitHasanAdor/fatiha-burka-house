"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";

function readCart() {
  try {
    const raw = localStorage.getItem("fatiha-cart");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeCart(list) {
  localStorage.setItem("fatiha-cart", JSON.stringify(list));
  window.dispatchEvent(new Event("fatiha-cart-updated"));
}

export default function CartClient() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setMounted(true);
    setCart(readCart());

    const sync = () => setCart(readCart());
    window.addEventListener("fatiha-cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("fatiha-cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) =>
          sum + Number(item.unitPrice || 0) * Number(item.qty || 1),
        0
      ),
    [cart]
  );

  const updateQty = (id, nextQty) => {
    const q = Math.max(1, Number(nextQty) || 1);
    const next = cart.map((item) =>
      item.id === id ? { ...item, qty: q } : item
    );
    setCart(next);
    writeCart(next);
  };

  const removeItem = (id) => {
    const next = cart.filter((item) => item.id !== id);
    setCart(next);
    writeCart(next);
    toast.success("Removed from cart");
  };

  const clearAll = () => {
    setCart([]);
    writeCart([]);
    toast.success("Cart cleared");
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A1628] px-4 text-center">
        <FiShoppingBag className="h-14 w-14 text-[#C9B896]/35" />
        <h1 className="mt-4 font-serif text-2xl text-[#F5F0E6]">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#F5F0E6]/50">
          Browse the collection and add something you love.
        </p>
        <Link
          href="/products"
          className="mt-6 rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628]"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1628] pb-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Cart
            </p>
            <h1 className="mt-1 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-3xl">
              Shopping cart
            </h1>
            <p className="mt-1 text-sm text-[#F5F0E6]/50">
              {cart.length} item{cart.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-[#F5F0E6]/45 hover:text-red-400 transition"
          >
            Clear all
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Items */}
          <ul className="space-y-3 lg:col-span-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex gap-3 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-3 sm:gap-4 sm:p-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#1E2A44] bg-[#132038] sm:h-28 sm:w-24"
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name || ""}
                      fill
                      className="object-cover"
                      sizes="96px"
                      unoptimized
                    />
                  ) : null}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        className="line-clamp-2 text-sm font-medium text-[#F5F0E6] hover:text-white"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[11px] text-[#F5F0E6]/45">
                        {[item.colorName, item.length]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg p-1.5 text-[#F5F0E6]/40 hover:bg-red-500/10 hover:text-red-400"
                      aria-label="Remove"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <div className="flex items-center rounded-xl border border-[#1E2A44] bg-[#0A1628]">
                      <button
                        type="button"
                        className="p-2 text-[#C9B896]"
                        onClick={() =>
                          updateQty(item.id, Number(item.qty) - 1)
                        }
                      >
                        <FiMinus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[#F5F0E6]">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        className="p-2 text-[#C9B896]"
                        onClick={() =>
                          updateQty(item.id, Number(item.qty) + 1)
                        }
                      >
                        <FiPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#C9B896]">
                      ৳
                      {(
                        Number(item.unitPrice) * Number(item.qty)
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#C9B896]">
                Summary
              </h2>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between text-[#F5F0E6]/70">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-[#F5F0E6]/40">
                  Delivery calculated at checkout (Dhaka ৳80 · Outside ৳150)
                </p>
                <div className="flex justify-between border-t border-[#1E2A44] pt-3 text-base font-semibold text-[#F5F0E6]">
                  <span>Total</span>
                  <span className="text-[#C9B896]">
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() => router.push("/checkout")}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C9B896] py-3.5 text-sm font-semibold text-[#0A1628] shadow-lg hover:bg-[#d4c4a8]"
              >
                Checkout
                <FiArrowRight className="h-4 w-4" />
              </motion.button>

              <Link
                href="/products"
                className="mt-3 block text-center text-sm text-[#C9B896] hover:underline"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}