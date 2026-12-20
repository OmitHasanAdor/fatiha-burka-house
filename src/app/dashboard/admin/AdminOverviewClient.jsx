"use client";

import Link from "next/link";
import { FiPackage, FiShoppingBag, FiClock, FiAlertTriangle } from "react-icons/fi";

function StatCard({ label, value, icon: Icon, href }) {
  const content = (
    <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 transition hover:border-[#C9B896]/30">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#F5F0E6]/50">
          {label}
        </p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C9B896]/10 text-[#C9B896]">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 font-serif text-3xl text-[#F5F0E6]">{value}</p>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

export default function AdminOverviewClient({
  stats,
  recentOrders = [],
  recentProducts = [],
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
          Dashboard
        </p>
        <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6] sm:text-3xl">
          Overview
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard
          label="Products"
          value={stats.products ?? 0}
          icon={FiPackage}
          href="/dashboard/admin/products"
        />
        <StatCard
          label="Orders"
          value={stats.orders ?? 0}
          icon={FiShoppingBag}
          href="/dashboard/admin/orders"
        />
        <StatCard
          label="Pending"
          value={stats.pendingOrders ?? 0}
          icon={FiClock}
          href="/dashboard/admin/orders?status=pending"
        />
        <StatCard
          label="Low stock"
          value={stats.lowStock ?? 0}
          icon={FiAlertTriangle}
          href="/dashboard/admin/products"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent orders */}
        <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#F5F0E6]">Recent orders</h2>
            <Link
              href="/dashboard/admin/orders"
              className="text-xs text-[#C9B896] hover:underline"
            >
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-[#F5F0E6]/45">No orders yet</p>
          ) : (
            <ul className="space-y-3">
              {recentOrders.map((o) => (
                <li
                  key={o._id || o.orderId}
                  className="flex items-center justify-between gap-2 border-b border-[#1E2A44] pb-3 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm text-[#F5F0E6]">
                      {o.customer?.name || "—"}
                    </p>
                    <p className="text-[11px] text-[#F5F0E6]/40">
                      {o.orderId} · {o.customer?.phone}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#C9B896]">
                      ৳{Number(o.total || 0).toLocaleString()}
                    </p>
                    <p className="text-[11px] capitalize text-[#F5F0E6]/45">
                      {o.status}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent products */}
        <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#F5F0E6]">Products</h2>
            <Link
              href="/dashboard/admin/products"
              className="text-xs text-[#C9B896] hover:underline"
            >
              Manage
            </Link>
          </div>
          {recentProducts.length === 0 ? (
            <p className="text-sm text-[#F5F0E6]/45">No products</p>
          ) : (
            <ul className="space-y-3">
              {recentProducts.map((p) => (
                <li
                  key={p._id || p.slug}
                  className="flex items-center justify-between gap-2 border-b border-[#1E2A44] pb-3 last:border-0"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm text-[#F5F0E6]">{p.name}</p>
                    <p className="text-[11px] text-[#F5F0E6]/40">{p.slug}</p>
                  </div>
                  <p className="text-sm text-[#C9B896]">
                    ৳
                    {Number(
                      p.pricing?.discountPrice || p.pricing?.regularPrice || 0
                    ).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}