"use client";

import Link from "next/link";
import { FiShoppingBag, FiHeart, FiPackage, FiUser } from "react-icons/fi";

const badge = {
  pending: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  confirmed: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  shipped: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  delivered: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-300 border-red-500/30",
};

export default function BuyerHomeClient({ user, orders = [] }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
          Account
        </p>
        <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6] sm:text-3xl">
          Hello{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
        </h1>
        <p className="mt-1 text-sm text-[#F5F0E6]/50">{user?.email}</p>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { href: "/cart", label: "Cart", icon: FiShoppingBag },
          { href: "/wishlist", label: "Wishlist", icon: FiHeart },
          { href: "/products", label: "Shop", icon: FiPackage },
          { href: "/contact", label: "Support", icon: FiUser },
        ].map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-2 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-4 text-center transition hover:border-[#C9B896]/35"
          >
            <Icon className="h-5 w-5 text-[#C9B896]" />
            <span className="text-sm text-[#F5F0E6]">{label}</span>
          </Link>
        ))}
      </div>

      {/* Orders */}
      <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
        <h2 className="text-sm font-semibold text-[#F5F0E6]">Your orders</h2>
        <p className="mt-1 text-xs text-[#F5F0E6]/40">
          Orders placed with this email address.
        </p>

        {orders.length === 0 ? (
          <div className="mt-6 text-center">
            <p className="text-sm text-[#F5F0E6]/50">No orders yet</p>
            <Link
              href="/products"
              className="mt-3 inline-block text-sm text-[#C9B896] hover:underline"
            >
              Browse collection →
            </Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {orders.map((o) => (
              <li
                key={o._id || o.orderId}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1E2A44] pb-3 last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">
                    {o.orderId}
                  </p>
                  <p className="text-[11px] text-[#F5F0E6]/40">
                    {o.createdAt
                      ? new Date(o.createdAt).toLocaleString()
                      : "—"}
                    {" · "}
                    {(o.items || []).length} item(s)
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#C9B896]">
                    ৳{Number(o.total || 0).toLocaleString()}
                  </p>
                  <span
                    className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] capitalize ${
                      badge[o.status] || badge.pending
                    }`}
                  >
                    {o.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}