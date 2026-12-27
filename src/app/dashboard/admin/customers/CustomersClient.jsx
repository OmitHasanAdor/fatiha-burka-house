"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FiSearch, FiPhone, FiMail } from "react-icons/fi";

export default function CustomersClient({
  initialCustomers = [],
  total = 0,
}) {
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return initialCustomers;
    return initialCustomers.filter((c) => {
      return (
        (c.name || "").toLowerCase().includes(s) ||
        (c.phone || "").toLowerCase().includes(s) ||
        (c.email || "").toLowerCase().includes(s) ||
        (c.address || "").toLowerCase().includes(s)
      );
    });
  }, [initialCustomers, q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            People
          </p>
          <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6]">
            Customers ({total})
          </h1>
          <p className="mt-1 text-sm text-[#F5F0E6]/45">
            From placed orders (phone / email).
          </p>
        </div>

        <div className="relative w-full max-w-xs">
          <FiSearch className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#C9B896]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, phone, email…"
            className="w-full rounded-xl border border-[#1E2A44] bg-[#0B1A2E] py-2.5 pr-3 pl-9 text-sm text-[#F5F0E6] outline-none placeholder:text-[#F5F0E6]/35 focus:border-[#C9B896]/50"
          />
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] py-16 text-center text-sm text-[#F5F0E6]/50">
          {initialCustomers.length === 0
            ? "No customers yet — orders ashle ekhane dekhabe."
            : "No match for this search."}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#1E2A44]">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[#0B1A2E] text-xs tracking-wide text-[#F5F0E6]/50 uppercase">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Orders</th>
                <th className="px-4 py-3">Spent</th>
                <th className="px-4 py-3">Last order</th>
              </tr>
            </thead>
            <tbody className="bg-[#0A1628]">
              {list.map((c) => (
                <tr
                  key={c.id || `${c.phone}-${c.email}`}
                  className="border-t border-[#1E2A44]"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#F5F0E6]">{c.name}</p>
                    {c.address ? (
                      <p className="mt-0.5 max-w-[220px] truncate text-[11px] text-[#F5F0E6]/40">
                        {c.address}
                      </p>
                    ) : null}
                  </td>
                  <td className="px-4 py-3">
                    {c.phone ? (
                      <a
                        href={`tel:${c.phone}`}
                        className="flex items-center gap-1.5 text-[#F5F0E6]/80 hover:text-[#C9B896]"
                      >
                        <FiPhone className="h-3.5 w-3.5 text-[#C9B896]" />
                        {c.phone}
                      </a>
                    ) : (
                      <span className="text-[#F5F0E6]/35">—</span>
                    )}
                    {c.email ? (
                      <a
                        href={`mailto:${c.email}`}
                        className="mt-1 flex items-center gap-1.5 text-[11px] text-[#F5F0E6]/50 hover:text-[#C9B896]"
                      >
                        <FiMail className="h-3 w-3" />
                        {c.email}
                      </a>
                    ) : null}
                  </td>
                  <td className="px-4 py-3 text-[#F5F0E6]">
                    {c.ordersCount}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#C9B896]">
                    ৳{Number(c.totalSpent || 0).toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[#F5F0E6]/80">
                      {c.lastOrderId || "—"}
                    </p>
                    <p className="text-[11px] text-[#F5F0E6]/40">
                      {c.lastOrderAt
                        ? new Date(c.lastOrderAt).toLocaleString()
                        : ""}
                    </p>
                    {c.lastStatus ? (
                      <p className="text-[11px] capitalize text-[#F5F0E6]/45">
                        {c.lastStatus}
                      </p>
                    ) : null}
                    {c.phone ? (
                      <Link
                        href={`/dashboard/admin/orders`}
                        className="mt-1 inline-block text-[11px] text-[#C9B896] hover:underline"
                      >
                        View orders
                      </Link>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}