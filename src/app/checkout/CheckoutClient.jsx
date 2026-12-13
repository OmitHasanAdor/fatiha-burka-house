"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import {
  FiMapPin,
  FiPhone,
  FiUser,
  FiTruck,
  FiShoppingBag,
  FiArrowLeft,
} from "react-icons/fi";

const DELIVERY = {
  dhaka: 80,
  outside: 150,
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

function readCart() {
  try {
    const raw = localStorage.getItem("fatiha-cart");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function clearCart() {
  localStorage.setItem("fatiha-cart", JSON.stringify([]));
  window.dispatchEvent(new Event("fatiha-cart-updated"));
}

export default function CheckoutClient() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    area: "dhaka", // dhaka | outside
    note: "",
  });

  useEffect(() => {
    setMounted(true);
    setCart(readCart());
  }, []);

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + Number(item.unitPrice || 0) * Number(item.qty || 1),
        0
      ),
    [cart]
  );

  const deliveryFee =
    form.area === "dhaka" ? DELIVERY.dhaka : DELIVERY.outside;
  const total = subtotal + (cart.length ? deliveryFee : 0);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart.length) {
      toast.error("Your cart is empty");
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("Please fill name, phone and address");
      return;
    }
    if (!/^01\d{9}$/.test(form.phone.trim())) {
      toast.error("Enter a valid BD phone (01XXXXXXXXX)");
      return;
    }

    setLoading(true);

    const payload = {
      customer: {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        note: form.note.trim() || undefined,
      },
      deliveryArea: form.area,
      deliveryFee,
      paymentMethod: "COD",
      items: cart.map((item) => ({
        slug: item.slug,
        name: item.name,
        productCode: item.productCode,
        color: item.color,
        colorName: item.colorName,
        length: item.length,
        qty: item.qty,
        unitPrice: item.unitPrice,
        image: item.image,
      })),
      subtotal,
      total,
    };

    try {
      // Backend order API — adjust path if needed
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Order failed");
      }

      const data = await res.json().catch(() => ({}));
      clearCart();
      toast.success("Order placed successfully");

      const orderId = data.orderId || data._id || data.id || "";
      router.push(
        orderId
          ? `/order-success?id=${encodeURIComponent(orderId)}`
          : "/order-success"
      );
    } catch (err) {
      console.error(err);
      // Dev fallback: still succeed locally if API not ready
      if (process.env.NODE_ENV === "development") {
        const fakeId = `ORD-${Date.now().toString(36).toUpperCase()}`;
        clearCart();
        toast.success("Order placed (demo)");
        router.push(`/order-success?id=${fakeId}`);
      } else {
        toast.error(err.message || "Could not place order");
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none transition focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/20";

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A1628] px-4">
        <FiShoppingBag className="h-12 w-12 text-[#C9B896]/40" />
        <p className="mt-4 text-[#F5F0E6]/70">Your cart is empty</p>
        <Link
          href="/products"
          className="mt-4 rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628]"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1628] pb-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-[#C9B896] hover:underline"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to cart
        </Link>

        <h1 className="font-serif text-2xl font-medium tracking-wide text-[#F5F0E6] sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-[#F5F0E6]/50">
          Cash on delivery · No account required
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5"
        >
          {/* Form */}
          <div className="space-y-5 lg:col-span-3">
            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#C9B896]">
                Delivery details
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Full name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                    <input
                      name="name"
                      value={form.name}
                      onChange={onChange}
                      required
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Phone
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={onChange}
                      required
                      placeholder="01XXXXXXXXX"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Full address
                  </label>
                  <div className="relative">
                    <FiMapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C9B896]" />
                    <textarea
                      name="address"
                      value={form.address}
                      onChange={onChange}
                      required
                      rows={3}
                      placeholder="House, road, area, district"
                      className={`${inputClass} resize-none pt-3`}
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm text-[#F5F0E6]/70">
                    Note (optional)
                  </label>
                  <textarea
                    name="note"
                    value={form.note}
                    onChange={onChange}
                    rows={2}
                    placeholder="Landmark, preferred time..."
                    className="w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/20"
                  />
                </div>
              </div>
            </div>

            {/* Delivery area */}
            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[#C9B896]">
                <FiTruck className="h-4 w-4" />
                Delivery area
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition ${
                    form.area === "dhaka"
                      ? "border-[#C9B896] bg-[#C9B896]/10"
                      : "border-[#1E2A44] hover:border-[#C9B896]/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="area"
                      value="dhaka"
                      checked={form.area === "dhaka"}
                      onChange={onChange}
                      className="accent-[#C9B896]"
                    />
                    <span className="text-sm text-[#F5F0E6]">Inside Dhaka</span>
                  </div>
                  <span className="text-sm font-semibold text-[#C9B896]">
                    ৳{DELIVERY.dhaka}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 transition ${
                    form.area === "outside"
                      ? "border-[#C9B896] bg-[#C9B896]/10"
                      : "border-[#1E2A44] hover:border-[#C9B896]/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="area"
                      value="outside"
                      checked={form.area === "outside"}
                      onChange={onChange}
                      className="accent-[#C9B896]"
                    />
                    <span className="text-sm text-[#F5F0E6]">Outside Dhaka</span>
                  </div>
                  <span className="text-sm font-semibold text-[#C9B896]">
                    ৳{DELIVERY.outside}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-[#C9B896]">
                Order summary
              </h2>

              <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
                {cart.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg border border-[#1E2A44] bg-[#132038]">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="48px"
                          unoptimized
                        />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#F5F0E6]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#F5F0E6]/45">
                        {[item.colorName, item.length].filter(Boolean).join(" · ")}{" "}
                        × {item.qty}
                      </p>
                      <p className="text-xs font-medium text-[#C9B896]">
                        ৳
                        {(
                          Number(item.unitPrice) * Number(item.qty)
                        ).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-[#1E2A44] pt-4 text-sm">
                <div className="flex justify-between text-[#F5F0E6]/70">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#F5F0E6]/70">
                  <span>Delivery</span>
                  <span>৳{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#F5F0E6]">
                  <span>Total</span>
                  <span className="text-[#C9B896]">
                    ৳{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-[#F5F0E6]/40">
                Payment: Cash on delivery (COD)
              </p>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-[#C9B896] py-3.5 text-sm font-semibold text-[#0A1628] shadow-lg transition hover:bg-[#d4c4a8] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Placing order..." : "Place order"}
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}