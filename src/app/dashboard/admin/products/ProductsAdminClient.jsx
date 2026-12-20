"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiPlus, FiTrash2, FiExternalLink } from "react-icons/fi";
import { deleteProduct } from "@/lib/api";

function thumb(p) {
  return p?.colors?.[0]?.images?.[0]?.url || "";
}

function price(p) {
  const d = p?.pricing?.discountPrice;
  const r = p?.pricing?.regularPrice;
  if (d && r && d < r) return d;
  return d || r || 0;
}

export default function ProductsAdminClient({ initialProducts = [] }) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [busy, setBusy] = useState(null);

  const onDelete = async (id, name) => {
    if (!confirm(`Deactivate “${name}”?`)) return;
    setBusy(id);
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deactivated");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Delete failed");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
            Catalog
          </p>
          <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6]">
            Products ({products.length})
          </h1>
        </div>
        <Link
          href="/dashboard/admin/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-[#C9B896] px-4 py-2.5 text-sm font-semibold text-[#0A1628] hover:bg-[#d4c4a8]"
        >
          <FiPlus className="h-4 w-4" />
          Add product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] py-16 text-center">
          <p className="text-sm text-[#F5F0E6]/50">No products yet</p>
          <Link
            href="/dashboard/admin/products/new"
            className="mt-3 inline-block text-sm text-[#C9B896] hover:underline"
          >
            Create first product
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#1E2A44]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#0B1A2E] text-xs uppercase tracking-wide text-[#F5F0E6]/50">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Flags</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => {
                const id = p._id;
                const img = thumb(p);
                return (
                  <tr key={id || p.slug} className="border-t border-[#1E2A44]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-[#132038]">
                          {img ? (
                            <Image
                              src={img}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="40px"
                              unoptimized
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#F5F0E6]">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-[#F5F0E6]/40">
                            {p.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#F5F0E6]/60">
                      {p.productCode || "—"}
                    </td>
                    <td className="px-4 py-3 text-[#C9B896]">
                      ৳{Number(price(p)).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {p.isFeatured && (
                          <span className="rounded-full bg-[#C9B896]/15 px-2 py-0.5 text-[10px] text-[#C9B896]">
                            Featured
                          </span>
                        )}
                        {p.isNewArrival && (
                          <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] text-sky-300">
                            New
                          </span>
                        )}
                        {p.isBestSeller && (
                          <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] text-violet-300">
                            Best
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/products/${p.slug}`}
                          target="_blank"
                          className="rounded-lg border border-[#1E2A44] p-2 text-[#F5F0E6]/50 hover:text-[#C9B896]"
                          title="View"
                        >
                          <FiExternalLink className="h-4 w-4" />
                        </Link>
                        <Link
                          href={`/dashboard/admin/products/${id}/edit`}
                          className="rounded-lg border border-[#1E2A44] px-2.5 py-1.5 text-xs text-[#F5F0E6]/70 hover:border-[#C9B896]/40"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={busy === id}
                          onClick={() => onDelete(id, p.name)}
                          className="rounded-lg border border-[#1E2A44] p-2 text-[#F5F0E6]/40 hover:border-red-400/40 hover:text-red-400"
                          title="Deactivate"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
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