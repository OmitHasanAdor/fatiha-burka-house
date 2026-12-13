"use client";

import Image from "next/image";
import Link from "next/link";
import { FiHeart } from "react-icons/fi";
import { useEffect, useState } from "react";

function getPrimaryImage(product) {
  const colors = product?.colors || [];
  const first = colors[0];
  const img = first?.images?.[0]?.url;
  return img || "/placeholder-product.png";
}

function getPrice(product) {
  const p = product?.pricing;
  if (!p) return { regular: null, discount: null };
  return {
    regular: p.regularPrice,
    discount: p.discountPrice,
  };
}

export default function ProductCard({ product }) {
  const [wish, setWish] = useState(false);
  const href = `/products/${product.slug}`;
  const image = getPrimaryImage(product);
  const { regular, discount } = getPrice(product);
  const hasDiscount =
    discount != null && regular != null && discount < regular;

  useEffect(() => {
    try {
      const raw = localStorage.getItem("fatiha-wishlist");
      const list = raw ? JSON.parse(raw) : [];
      setWish(list.some((i) => i.slug === product.slug));
    } catch {
      setWish(false);
    }
  }, [product.slug]);

  const toggleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const raw = localStorage.getItem("fatiha-wishlist");
      let list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) list = [];

      if (wish) {
        list = list.filter((i) => i.slug !== product.slug);
        setWish(false);
      } else {
        list.push({
          slug: product.slug,
          name: product.name,
          image,
          price: discount ?? regular,
        });
        setWish(true);
      }
      localStorage.setItem("fatiha-wishlist", JSON.stringify(list));
      window.dispatchEvent(new Event("fatiha-wishlist-updated"));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] transition hover:border-[#C9B896]/40"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#132038]">
        <Image
          src={image}
          alt={product.name || "Product"}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isNewArrival && (
            <span className="rounded-full bg-[#C9B896] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0A1628]">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="rounded-full border border-[#C9B896]/40 bg-[#0A1628]/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#C9B896] backdrop-blur-sm">
              Best
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          type="button"
          onClick={toggleWish}
          aria-label="Wishlist"
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#0A1628]/60 text-[#F5F0E6] backdrop-blur-sm transition hover:bg-[#0A1628]/80"
        >
          <FiHeart
            className={`h-4 w-4 ${wish ? "fill-[#C9B896] text-[#C9B896]" : ""}`}
          />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <p className="line-clamp-2 text-sm font-medium text-[#F5F0E6] group-hover:text-white">
          {product.name}
        </p>
        {product.fabric && (
          <p className="text-[11px] text-[#F5F0E6]/45">{product.fabric}</p>
        )}

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          {hasDiscount ? (
            <>
              <span className="text-sm font-semibold text-[#C9B896]">
                ৳{discount.toLocaleString()}
              </span>
              <span className="text-xs text-[#F5F0E6]/40 line-through">
                ৳{regular.toLocaleString()}
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-[#C9B896]">
              ৳{(discount ?? regular)?.toLocaleString?.() ?? "—"}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}