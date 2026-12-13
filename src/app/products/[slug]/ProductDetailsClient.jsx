"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import {
  FiHeart,
  FiShoppingBag,
  FiMinus,
  FiPlus,
  FiChevronLeft,
  FiChevronRight,
  FiZap,
  FiX,
  FiInfo,
  FiTruck,
} from "react-icons/fi";

const DELIVERY = {
  dhaka: 80,
  outside: 150,
};

function getPricing(product) {
  const p = product.pricing || {};
  const regular = Number(p.regularPrice) || 0;
  const discount = Number(p.discountPrice) || 0;
  const base = discount > 0 && discount < regular ? discount : regular;
  return { regular, discount, base };
}

function getColorImages(product, colorCode) {
  if (Array.isArray(product.colors) && product.colors.length) {
    const c =
      product.colors.find((x) => x.code === colorCode) || product.colors[0];
    return (c?.images || [])
      .map((im) =>
        typeof im === "string" ? { url: im, angle: "", alt: "" } : im
      )
      .filter((im) => im?.url);
  }
  return [];
}

function getColorStock(colorObj, lengthLabel) {
  if (!colorObj) return 0;
  // inventory has length + bodySize — body skip, so sum by length or use color.stock
  if (Array.isArray(colorObj.inventory) && colorObj.inventory.length && lengthLabel) {
    const rows = colorObj.inventory.filter(
      (r) => String(r.length) === String(lengthLabel)
    );
    if (rows.length) {
      return rows.reduce((sum, r) => sum + (Number(r.stock) || 0), 0);
    }
  }
  return Number(colorObj.stock ?? 0);
}

function readWish(slug) {
  try {
    const raw = localStorage.getItem("fatiha-wishlist");
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) && list.some((i) => i.slug === slug);
  } catch {
    return false;
  }
}

export default function ProductDetailsClient({ product }) {
  const router = useRouter();

  const hasColors = Array.isArray(product.colors) && product.colors.length > 0;
  const lengthSizes = product.lengthSizes || [];

  const [colorCode, setColorCode] = useState(
    hasColors ? product.colors[0].code : ""
  );
  const [activeImg, setActiveImg] = useState(0);
  const [lengthIdx, setLengthIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [guideOpen, setGuideOpen] = useState(false);
  const [wished, setWished] = useState(false);

  useEffect(() => {
    setWished(readWish(product.slug));
  }, [product.slug]);

  const { regular, discount, base } = getPricing(product);
  const hasDiscount = discount > 0 && discount < regular;
  const displayPrice = base;

  const images = useMemo(
    () => getColorImages(product, colorCode),
    [product, colorCode]
  );
  const colorObj = hasColors
    ? product.colors.find((c) => c.code === colorCode) || product.colors[0]
    : null;

  const selectedLength = lengthSizes[lengthIdx] || lengthSizes[0];
  const lengthLabel = selectedLength?.label || selectedLength?.length || "";

  const stock = hasColors
    ? getColorStock(colorObj, lengthLabel)
    : Number(product.stock) || 0;
  const outOfStock = stock <= 0;

  const mainSrc = images[activeImg]?.url || images[0]?.url;
  const mainAlt = images[activeImg]?.alt || product.name;

  const onColorChange = (code) => {
    setColorCode(code);
    setActiveImg(0);
  };

  const buildCartItem = () => ({
    id: `${product.slug}-${colorCode}-${lengthLabel}`,
    slug: product.slug,
    name: product.name,
    productCode: product.productCode,
    image: mainSrc || "",
    color: colorCode,
    colorName: colorObj?.name || colorCode,
    length: lengthLabel,
    qty,
    unitPrice: displayPrice,
    regularPrice: regular,
  });

  const handleAdd = () => {
    if (outOfStock) {
      toast.error("Out of stock");
      return;
    }
    try {
      const raw = localStorage.getItem("fatiha-cart");
      let list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) list = [];

      const item = buildCartItem();
      const idx = list.findIndex((x) => x.id === item.id);
      if (idx >= 0) {
        list[idx].qty = (Number(list[idx].qty) || 0) + qty;
      } else {
        list.push(item);
      }
      localStorage.setItem("fatiha-cart", JSON.stringify(list));
      window.dispatchEvent(new Event("fatiha-cart-updated"));
      toast.success("Added to cart");
    } catch (err) {
      console.error(err);
      toast.error("Could not add to cart");
    }
  };

  const handleBuyNow = () => {
    handleAdd();
    router.push("/checkout");
  };

  const handleWish = () => {
    try {
      const raw = localStorage.getItem("fatiha-wishlist");
      let list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) list = [];

      if (wished) {
        list = list.filter((i) => i.slug !== product.slug);
        setWished(false);
        toast.success("Removed from wishlist");
      } else {
        list.push({
          slug: product.slug,
          name: product.name,
          image: mainSrc || "",
          price: displayPrice,
        });
        setWished(true);
        toast.success("Added to wishlist");
      }
      localStorage.setItem("fatiha-wishlist", JSON.stringify(list));
      window.dispatchEvent(new Event("fatiha-wishlist-updated"));
    } catch (err) {
      console.error(err);
    }
  };

  const prevImg = () =>
    setActiveImg((i) => (i - 1 + Math.max(images.length, 1)) % images.length);
  const nextImg = () =>
    setActiveImg((i) => (i + 1) % Math.max(images.length, 1));

  return (
    <div className="min-h-screen bg-[#0A1628] pb-12">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {/* Breadcrumb */}
        <nav className="mb-6 text-xs text-[#F5F0E6]/50">
          <Link href="/" className="hover:text-[#C9B896]">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/products" className="hover:text-[#C9B896]">
            Shop
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-[#F5F0E6]/80">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#1E2A44] bg-[#0B1A2E]">
              {mainSrc ? (
                <Image
                  src={mainSrc}
                  alt={mainAlt}
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#F5F0E6]/40">
                  No image
                </div>
              )}

              {outOfStock && (
                <span className="absolute inset-0 z-10 flex items-center justify-center bg-black/40">
                  <span className="rounded-full bg-[#0A1628] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#F5F0E6] border border-[#1E2A44]">
                    Out of Stock
                  </span>
                </span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImg}
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#0A1628]/80 p-2 text-[#F5F0E6] border border-[#1E2A44]"
                    aria-label="Previous"
                  >
                    <FiChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImg}
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-[#0A1628]/80 p-2 text-[#F5F0E6] border border-[#1E2A44]"
                    aria-label="Next"
                  >
                    <FiChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {images.length > 0 && (
                <p className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-[11px] capitalize text-white">
                  {activeImg + 1}/{images.length}
                  {images[activeImg]?.angle
                    ? ` · ${images[activeImg].angle}`
                    : ""}
                </p>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((im, i) => (
                  <button
                    key={`${im.url}-${i}`}
                    type="button"
                    onClick={() => setActiveImg(i)}
                    className={`relative h-16 w-14 shrink-0 overflow-hidden rounded-lg border-2 ${
                      i === activeImg
                        ? "border-[#C9B896]"
                        : "border-[#1E2A44] opacity-70"
                    }`}
                  >
                    <Image
                      src={im.url}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="56px"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.productCode && (
              <p className="text-xs text-[#F5F0E6]/45">
                Product Code:{" "}
                <span className="font-medium text-[#F5F0E6]/80">
                  {product.productCode}
                </span>
              </p>
            )}

            <h1 className="mt-1 font-serif text-2xl font-medium tracking-wide text-[#F5F0E6] sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-end gap-2">
              <span className="text-2xl font-semibold text-[#C9B896]">
                ৳{displayPrice.toLocaleString()}
              </span>
              {hasDiscount && (
                <span className="text-sm text-[#F5F0E6]/40 line-through">
                  ৳{regular.toLocaleString()}
                </span>
              )}
            </div>

            <p
              className={`mt-2 text-sm font-medium ${
                outOfStock ? "text-red-400" : "text-emerald-400/90"
              }`}
            >
              {outOfStock
                ? "Out of stock for this size/color"
                : `${stock} in stock`}
            </p>

            {/* Delivery */}
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#1E2A44] bg-[#0B1A2E] px-3 py-2.5 text-xs text-[#F5F0E6]/70">
              <FiTruck className="mt-0.5 h-4 w-4 shrink-0 text-[#C9B896]" />
              <div>
                <p>
                  <span className="font-medium text-[#F5F0E6]">Inside Dhaka:</span>{" "}
                  ৳{DELIVERY.dhaka}
                </p>
                <p className="mt-0.5">
                  <span className="font-medium text-[#F5F0E6]">Outside Dhaka:</span>{" "}
                  ৳{DELIVERY.outside}
                </p>
              </div>
            </div>

            {/* Color */}
            {hasColors && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#F5F0E6]/50">
                  Color:{" "}
                  <span className="font-semibold normal-case text-[#F5F0E6]">
                    {colorObj?.name || colorCode}
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.colors.map((c) => {
                    const thumb =
                      c.images?.find((im) => im.angle === "front")?.url ||
                      c.images?.[0]?.url ||
                      "";
                    const active = colorCode === c.code;

                    return (
                      <button
                        key={c.code}
                        type="button"
                        title={c.name}
                        onClick={() => onColorChange(c.code)}
                        className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-24 sm:w-20 ${
                          active
                            ? "border-[#C9B896] ring-2 ring-[#C9B896]/25"
                            : "border-[#1E2A44] opacity-85 hover:border-[#C9B896]/50"
                        }`}
                      >
                        {thumb ? (
                          <Image
                            src={thumb}
                            alt={c.name}
                            fill
                            className="object-cover object-top"
                            sizes="80px"
                            unoptimized
                          />
                        ) : (
                          <span
                            className="absolute inset-0"
                            style={{ backgroundColor: c.hex || "#333" }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Length only (body size skipped) */}
            {lengthSizes.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#F5F0E6]/50">
                    Length / Size
                  </p>
                  {product.sizeGuide && (
                    <button
                      type="button"
                      onClick={() => setGuideOpen(true)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#C9B896] hover:underline"
                    >
                      <FiInfo className="h-3.5 w-3.5" />
                      Size guide
                    </button>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {lengthSizes.map((s, i) => (
                    <button
                      key={s.label || s.length || i}
                      type="button"
                      onClick={() => setLengthIdx(i)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        lengthIdx === i
                          ? "border-[#C9B896] bg-[#C9B896] text-[#0A1628]"
                          : "border-[#1E2A44] bg-[#0B1A2E] text-[#F5F0E6] hover:border-[#C9B896]/40"
                      }`}
                    >
                      {s.label}
                      {s.length != null ? (
                        <span className="opacity-80"> ({s.length}&quot;)</span>
                      ) : null}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="mt-5 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase text-[#F5F0E6]/50">
                Qty
              </span>
              <div className="flex items-center rounded-xl border border-[#1E2A44] bg-[#0B1A2E]">
                <button
                  type="button"
                  className="p-2 text-[#C9B896]"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <FiMinus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-[#F5F0E6]">
                  {qty}
                </span>
                <button
                  type="button"
                  className="p-2 text-[#C9B896]"
                  onClick={() =>
                    setQty((q) => Math.min(stock > 0 ? stock : q + 1, q + 1))
                  }
                >
                  <FiPlus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-row gap-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                disabled={outOfStock}
                onClick={handleBuyNow}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#C9B896] py-3 text-xs font-semibold text-[#0A1628] shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiZap className="h-3.5 w-3.5 shrink-0" />
                Buy Now
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                disabled={outOfStock}
                onClick={handleAdd}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#C9B896] bg-transparent py-3 text-xs font-semibold text-[#C9B896] disabled:opacity-50"
              >
                <FiShoppingBag className="h-3.5 w-3.5 shrink-0" />
                Add to Cart
              </motion.button>

              <button
                type="button"
                onClick={handleWish}
                className={`flex w-[44px] shrink-0 items-center justify-center rounded-xl border ${
                  wished
                    ? "border-[#C9B896] bg-[#C9B896]/15 text-[#C9B896]"
                    : "border-[#1E2A44] text-[#F5F0E6]/50"
                }`}
                aria-label="Wishlist"
              >
                <FiHeart className={`h-5 w-5 ${wished ? "fill-current" : ""}`} />
              </button>
            </div>

            {product.fabric && (
              <p className="mt-5 text-sm text-[#F5F0E6]/55">
                <span className="font-semibold text-[#F5F0E6]/80">Fabric:</span>{" "}
                {product.fabric}
              </p>
            )}

            {product.description && (
              <p className="mt-3 text-sm leading-relaxed text-[#F5F0E6]/55">
                {product.description}
              </p>
            )}

            <Link
              href="/products"
              className="mt-6 inline-block text-sm text-[#C9B896] hover:underline"
            >
              ← Back to shop
            </Link>
          </div>
        </div>
      </div>

      {/* Size guide modal — length only */}
      <AnimatePresence>
        {guideOpen && product.sizeGuide && (
          <motion.div
            className="fixed inset-0 z-[96] flex items-end justify-center sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/60"
              aria-label="Close"
              onClick={() => setGuideOpen(false)}
            />
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              className="relative z-10 max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 shadow-xl sm:rounded-2xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#F5F0E6]">
                  Size Guide
                </h3>
                <button
                  type="button"
                  onClick={() => setGuideOpen(false)}
                  className="rounded-full p-2 text-[#F5F0E6]/60 hover:bg-[#132038]"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>
              <table className="w-full min-w-[240px] text-left text-xs">
                <thead>
                  <tr className="bg-[#132038] text-[#F5F0E6]">
                    <th className="px-3 py-2 font-semibold">Size</th>
                    <th className="px-3 py-2 font-semibold">
                      {product.sizeGuide.lengthLabel || "Length"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lengthSizes.map((s) => (
                    <tr key={s.label} className="border-b border-[#1E2A44]">
                      <td className="px-3 py-2 font-medium text-[#F5F0E6]">
                        {s.label}
                      </td>
                      <td className="px-3 py-2 text-[#F5F0E6]/70">
                        {s.length}
                        {s.unit ? ` ${s.unit}` : '"'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {product.sizeGuide.note && (
                <p className="mt-4 text-[11px] leading-relaxed text-[#F5F0E6]/45">
                  {product.sizeGuide.note}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}