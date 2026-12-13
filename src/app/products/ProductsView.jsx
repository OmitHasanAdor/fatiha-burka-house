"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";

const filters = [
  { label: "All", href: "/products", key: null },
  { label: "Burkha", href: "/products?category=burkha", key: "burkha" },
  { label: "Hijab", href: "/products?category=hijab", key: "hijab" },
  { label: "Niqab", href: "/products?category=niqab", key: "niqab" },
  { label: "Outfits", href: "/products?category=outfits", key: "outfits" },
];

export default function ProductsView({ products = [], params }) {
  const list = Array.isArray(products) ? products : [];
  const count = list.length;
  const activeCategory = params?.category?.toLowerCase() || null;

  const title = params?.search
    ? `Search: “${params.search}”`
    : params?.category
      ? String(params.category).charAt(0).toUpperCase() +
        String(params.category).slice(1)
      : "All Products";

  return (
    <div className="min-h-screen bg-[#0A1628]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Collection
            </p>
            <h1 className="mt-1 font-serif text-2xl font-medium tracking-wide text-[#F5F0E6] sm:text-3xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-[#F5F0E6]/55">
              {count} product{count !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 text-sm">
            {filters.map((f) => {
              const isActive = f.key
                ? activeCategory === f.key
                : !activeCategory && !params?.search;

              return (
                <Link
                  key={f.href}
                  href={f.href}
                  className={
                    isActive
                      ? "rounded-full border border-[#C9B896] bg-[#C9B896] px-3.5 py-1.5 text-xs font-medium text-[#0A1628] transition"
                      : "rounded-full border border-[#1E2A44] bg-[#0B1A2E] px-3.5 py-1.5 text-xs font-medium text-[#F5F0E6]/70 transition hover:border-[#C9B896]/40 hover:text-[#F5F0E6]"
                  }
                >
                  {f.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Grid / Empty */}
        {count === 0 ? (
          <div className="rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] py-20 text-center">
            <p className="text-[#F5F0E6]/60">No products found.</p>
            <Link
              href="/products"
              className="mt-3 inline-block text-sm font-medium text-[#C9B896] hover:underline"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p._id || p.slug} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}