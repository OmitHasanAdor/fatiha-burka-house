import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function OurProducts() {
  let products = [];
  try {
    products = await getProducts({ limit: 4 });
  } catch {
    products = [];
  }

  if (!products.length) return null;

  return (
    <section className="bg-[#0A1628] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Catalog
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-3xl">
              Our products
            </h2>
          </div>
          <Link
            href="/products"
            className="rounded-full border border-[#C9B896]/40 px-4 py-2 text-sm font-medium text-[#C9B896] transition hover:bg-[#C9B896] hover:text-[#0A1628]"
          >
            All products →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id || p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}