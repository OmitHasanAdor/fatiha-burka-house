"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import toast from "react-hot-toast";
import { FiHeart, FiShoppingBag, FiTrash2 } from "react-icons/fi";

function readWish() {
  try {
    const raw = localStorage.getItem("fatiha-wishlist");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeWish(list) {
  localStorage.setItem("fatiha-wishlist", JSON.stringify(list));
  window.dispatchEvent(new Event("fatiha-wishlist-updated"));
}

function readCart() {
  try {
    const raw = localStorage.getItem("fatiha-cart");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeCart(list) {
  localStorage.setItem("fatiha-cart", JSON.stringify(list));
  window.dispatchEvent(new Event("fatiha-cart-updated"));
}

export default function WishlistClient() {
  const [mounted, setMounted] = useState(false);
  const [items, setItems] = useState([]);

  useEffect(() => {
    setMounted(true);
    setItems(readWish());

    const sync = () => setItems(readWish());
    window.addEventListener("fatiha-wishlist-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("fatiha-wishlist-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const removeItem = (slug) => {
    const next = items.filter((i) => i.slug !== slug);
    setItems(next);
    writeWish(next);
    toast.success("Removed from wishlist");
  };

  const clearAll = () => {
    setItems([]);
    writeWish([]);
    toast.success("Wishlist cleared");
  };

  const moveToCart = (item) => {
    try {
      const cart = readCart();
      const id = `${item.slug}-wish`;
      const existing = cart.find((c) => c.slug === item.slug && !c.color && !c.length);

      if (existing) {
        existing.qty = (Number(existing.qty) || 1) + 1;
      } else {
        cart.push({
          id,
          slug: item.slug,
          name: item.name,
          image: item.image || "",
          color: "",
          colorName: "",
          length: "",
          qty: 1,
          unitPrice: Number(item.price) || 0,
          regularPrice: Number(item.price) || 0,
        });
      }

      writeCart(cart);
      toast.success("Added to cart — pick size/color on product page if needed");
    } catch (err) {
      console.error(err);
      toast.error("Could not add to cart");
    }
  };

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A1628]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A1628] px-4 text-center">
        <FiHeart className="h-14 w-14 text-[#C9B896]/35" />
        <h1 className="mt-4 font-serif text-2xl text-[#F5F0E6]">
          Wishlist is empty
        </h1>
        <p className="mt-2 text-sm text-[#F5F0E6]/50">
          Save pieces you love and find them here later.
        </p>
        <Link
          href="/products"
          className="mt-6 rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628]"
        >
          Browse collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A1628] pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
              Saved
            </p>
            <h1 className="mt-1 font-serif text-2xl font-medium text-[#F5F0E6] sm:text-3xl">
              Wishlist
            </h1>
            <p className="mt-1 text-sm text-[#F5F0E6]/50">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={clearAll}
            className="text-xs text-[#F5F0E6]/45 transition hover:text-red-400"
          >
            Clear all
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E2A44] bg-[#0B1A2E]"
            >
              <Link
                href={`/products/${item.slug}`}
                className="relative aspect-[3/4] overflow-hidden bg-[#132038]"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name || ""}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-[#F5F0E6]/30">
                    No image
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
                <Link
                  href={`/products/${item.slug}`}
                  className="line-clamp-2 text-sm font-medium text-[#F5F0E6] hover:text-white"
                >
                  {item.name}
                </Link>

                {item.price != null && (
                  <p className="text-sm font-semibold text-[#C9B896]">
                    ৳{Number(item.price).toLocaleString()}
                  </p>
                )}

                <div className="mt-auto flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => moveToCart(item)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C9B896] py-2 text-[11px] font-semibold text-[#0A1628] hover:bg-[#d4c4a8] sm:text-xs"
                  >
                    <FiShoppingBag className="h-3.5 w-3.5" />
                    Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="flex w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E2A44] text-[#F5F0E6]/45 hover:border-red-400/40 hover:text-red-400"
                    aria-label="Remove"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}