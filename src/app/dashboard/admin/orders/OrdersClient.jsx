"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateOrderStatus } from "@/lib/api";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const badge = {
  pending: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  confirmed: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  shipped: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  delivered: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  cancelled: "bg-red-500/15 text-red-300 border-red-500/30",
};

export default function OrdersClient({
  initialOrders = [],
  total = 0,
  statusFilter = "",
}) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);
  const [loadingId, setLoadingId] = useState(null);

  const onStatus = async (id, status) => {
    setLoadingId(id);
    try {
      const updated = await updateOrderStatus(id, status);
      setOrders((prev) =>
        prev.map((o) =>
          o._id === id || o.orderId === id
            ? { ...o, status: updated.status || status }
            : o
        )
      );
      toast.success(`Status → ${status}`);
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Update failed");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            Orders
          </p>
          <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6]">
            All orders ({total})
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard/admin/orders"
            className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
              !statusFilter
                ? "border-[#C9B896] bg-[#C9B896] text-[#0A1628]"
                : "border-[#1E2A44] text-[#F5F0E6]/70"
            }`}
          >
            All
          </Link>
          {STATUSES.map((s) => (
            <Link
              key={s}
              href={`/dashboard/admin/orders?status=${s}`}
              className={`rounded-full px-3 py-1.5 text-xs font-medium border capitalize ${
                statusFilter === s
                  ? "border-[#C9B896] bg-[#C9B896] text-[#0A1628]"
                  : "border-[#1E2A44] text-[#F5F0E6]/70"
              }`}
            >
              {s}
            </Link>
          ))}
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] py-16 text-center text-sm text-[#F5F0E6]/50">
          No orders found
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#1E2A44]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#0B1A2E] text-xs uppercase tracking-wide text-[#F5F0E6]/50">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Area</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Update</th>
              </tr>
            </thead>
            <tbody className="bg-[#0A1628]">
              {orders.map((o) => {
                const id = o._id || o.orderId;
                return (
                  <tr key={id} className="border-t border-[#1E2A44]">
                    <td className="px-4 py-3">
                      <p className="font-medium text-[#F5F0E6]">{o.orderId}</p>
                      <p className="text-[11px] text-[#F5F0E6]/40">
                        {o.createdAt
                          ? new Date(o.createdAt).toLocaleString()
                          : "—"}
                      </p>
                      <p className="text-[11px] text-[#F5F0E6]/40">
                        {(o.items || []).length} item(s)
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[#F5F0E6]">{o.customer?.name}</p>
                      <p className="text-[11px] text-[#F5F0E6]/45">
                        {o.customer?.phone}
                      </p>
                      <p className="max-w-[180px] truncate text-[11px] text-[#F5F0E6]/35">
                        {o.customer?.address}
                      </p>
                    </td>
                    <td className="px-4 py-3 font-medium text-[#C9B896]">
                      ৳{Number(o.total || 0).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 capitalize text-[#F5F0E6]/70">
                      {o.deliveryArea || "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${
                          badge[o.status] || badge.pending
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        disabled={loadingId === id}
                        value={o.status}
                        onChange={(e) => onStatus(id, e.target.value)}
                        className="rounded-lg border border-[#1E2A44] bg-[#0B1A2E] px-2 py-1.5 text-xs text-[#F5F0E6] outline-none focus:border-[#C9B896]/50"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}