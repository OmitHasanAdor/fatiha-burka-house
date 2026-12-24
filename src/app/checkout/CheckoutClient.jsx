"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiTruck } from "react-icons/fi";
import { createOrder } from "@/lib/api";
import { authClient } from "@/lib/auth-client"; // path adjust

const DELIVERY = {
  dhaka: 80,
  outside: 150,
};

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

const inputClass =
  "w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] px-4 py-3 text-sm text-[#F5F0E6] placeholder:text-[#F5F0E6]/35 outline-none focus:border-[#C9B896]/50 focus:ring-2 focus:ring-[#C9B896]/20";

export default function CheckoutClient() {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    deliveryArea: "dhaka",
    note: "",
  });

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

  // Prefill from logged-in user
  useEffect(() => {
    const u = session?.user;
    if (!u) return;
    setForm((f) => ({
      ...f,
      name: f.name || u.name || "",
      email: f.email || u.email || "",
    }));
  }, [session]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (sum, i) => sum + (Number(i.unitPrice) || 0) * (Number(i.qty) || 1),
        0
      ),
    [cart]
  );

  const deliveryCharge =
    form.deliveryArea === "outside" ? DELIVERY.outside : DELIVERY.dhaka;
  const total = subtotal + deliveryCharge;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!cart.length) {
      toast.error("Cart is empty");
      return;
    }
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("Name, phone and address are required");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        customer: {
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim().toLowerCase(),
          address: form.address.trim(),
        },
        items: cart.map((i) => ({
          slug: i.slug,
          name: i.name,
          productCode: i.productCode || "",
          image: i.image || "",
          color: i.color || "",
          colorName: i.colorName || "",
          length: i.length || "",
          qty: Number(i.qty) || 1,
          unitPrice: Number(i.unitPrice) || 0,
        })),
        deliveryArea: form.deliveryArea,
        subtotal,
        deliveryCharge,
        total,
        paymentMethod: "cod",
        note: form.note.trim(),
      };

      const order = await createOrder(payload);
      clearCart();
      toast.success("Order placed");

      const id = order?.orderId || order?._id;
      router.push(id ? `/order-success?orderId=${id}` : "/order-success");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Could not place order");
    } finally {
      setLoading(false);
    }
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
        <h1 className="font-serif text-2xl text-[#F5F0E6]">Cart is empty</h1>
        <p className="mt-2 text-sm text-[#F5F0E6]/50">
          Add products before checkout.
        </p>
        <Link
          href="/products"
          className="mt-6 rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628]"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1628] pb-16">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            Checkout
          </p>
          <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6] sm:text-3xl">
            Place your order
          </h1>
          <p className="mt-1 text-sm text-[#F5F0E6]/50">
            Cash on delivery · No account required
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5"
        >
          {/* Form */}
          <div className="space-y-4 lg:col-span-3">
            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-[#F5F0E6]">
                Delivery details
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
                    Full name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    required
                    className={inputClass}
                    placeholder="Your name"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
                      Phone *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={onChange}
                      required
                      className={inputClass}
                      placeholder="01XXXXXXXXX"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
                      Email (optional)
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={onChange}
                      className={inputClass}
                      placeholder="For order history"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
                    Full address *
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={onChange}
                    required
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder="House, road, area, district"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#F5F0E6]/60">
                    Note (optional)
                  </label>
                  <input
                    name="note"
                    value={form.note}
                    onChange={onChange}
                    className={inputClass}
                    placeholder="Landmark, preferred time…"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#F5F0E6]">
                <FiTruck className="h-4 w-4 text-[#C9B896]" />
                Delivery area
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  {
                    value: "dhaka",
                    label: "Inside Dhaka",
                    fee: DELIVERY.dhaka,
                  },
                  {
                    value: "outside",
                    label: "Outside Dhaka",
                    fee: DELIVERY.outside,
                  },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                      form.deliveryArea === opt.value
                        ? "border-[#C9B896] bg-[#C9B896]/10 text-[#F5F0E6]"
                        : "border-[#1E2A44] text-[#F5F0E6]/70"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="deliveryArea"
                        value={opt.value}
                        checked={form.deliveryArea === opt.value}
                        onChange={onChange}
                        className="accent-[#C9B896]"
                      />
                      {opt.label}
                    </span>
                    <span className="font-medium text-[#C9B896]">
                      ৳{opt.fee}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-[#F5F0E6]">
                Order summary
              </h2>

              <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
                {cart.map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-[#132038]">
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
                      <p className="truncate text-sm text-[#F5F0E6]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#F5F0E6]/45">
                        {[item.colorName, item.length].filter(Boolean).join(" · ")}
                        {" · "}×{item.qty}
                      </p>
                      <p className="text-xs text-[#C9B896]">
                        ৳
                        {(
                          (Number(item.unitPrice) || 0) *
                          (Number(item.qty) || 1)
                        ).toLocaleString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-[#1E2A44] pt-4 text-sm">
                <div className="flex justify-between text-[#F5F0E6]/60">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#F5F0E6]/60">
                  <span>Delivery</span>
                  <span>৳{deliveryCharge.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#F5F0E6]">
                  <span>Total</span>
                  <span className="text-[#C9B896]">
                    ৳{total.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-[#F5F0E6]/40">
                  Payment: Cash on delivery
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-5 w-full rounded-xl bg-[#C9B896] py-3.5 text-sm font-semibold text-[#0A1628] disabled:opacity-60"
              >
                {loading ? "Placing order…" : "Place order"}
              </button>

              <Link
                href="/cart"
                className="mt-3 block text-center text-xs text-[#C9B896] hover:underline"
              >
                ← Back to cart
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}