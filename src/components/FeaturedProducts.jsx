import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";

export default async function FeaturedProducts() {
  let products = [];
  try {
    products = await getProducts({ featured: true, limit: 8 });
    if (!products.length) {
      products = await getProducts({ limit: 8 });
    }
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
              Collection
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-3xl">
              Featured pieces
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-[#C9B896] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id || p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}