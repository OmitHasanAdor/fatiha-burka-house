"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createProduct, updateProduct } from "@/lib/api";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

const DEFAULT_LENGTHS = [
  { label: "M", length: 54, unit: "inch" },
  { label: "L", length: 56, unit: "inch" },
  { label: "XL", length: 58, unit: "inch" },
  { label: "XXL", length: 60, unit: "inch" },
];

function fromProduct(product) {
  const color = product?.colors?.[0] || {};
  const imgs = color.images || [];
  const byAngle = (a) =>
    imgs.find((im) => (im.angle || "").toLowerCase() === a)?.url || "";

  return {
    name: product?.name || "",
    slug: product?.slug || "",
    productCode: product?.productCode || "",
    subcategory: product?.subcategory || "full-cover",
    description: product?.description || "",
    fabric: product?.fabric || "Premium Nida",
    regularPrice: product?.pricing?.regularPrice ?? "",
    discountPrice: product?.pricing?.discountPrice ?? "",
    lengthM: product?.lengthSizes?.[0]?.length ?? 54,
    lengthL: product?.lengthSizes?.[1]?.length ?? 56,
    lengthXL: product?.lengthSizes?.[2]?.length ?? 58,
    lengthXXL: product?.lengthSizes?.[3]?.length ?? 60,
    colorName: color.name || "",
    colorCode: color.code || "",
    colorHex: color.hex || "#0A1628",
    stock: color.stock ?? 0,
    imgFront: byAngle("front") || imgs[0]?.url || "",
    imgSide: byAngle("side") || imgs[1]?.url || "",
    imgBack: byAngle("back") || imgs[2]?.url || "",
    sizeGuideNote: product?.sizeGuide?.note || "",
    isFeatured: !!product?.isFeatured,
    isNewArrival: !!product?.isNewArrival,
    isBestSeller: !!product?.isBestSeller,
    isActive: product?.isActive !== false,
  };
}

function buildPayload(form) {
  const images = [];
  if (form.imgFront.trim()) {
    images.push({
      url: form.imgFront.trim(),
      angle: "front",
      alt: `${form.name} front view`,
    });
  }
  if (form.imgSide.trim()) {
    images.push({
      url: form.imgSide.trim(),
      angle: "side",
      alt: `${form.name} side view`,
    });
  }
  if (form.imgBack.trim()) {
    images.push({
      url: form.imgBack.trim(),
      angle: "back",
      alt: `${form.name} back view`,
    });
  }

  const colorName = form.colorName.trim() || "Default";
  const colorCode =
    form.colorCode.trim() ||
    slugify(colorName) ||
    "default";

  const lengthSizes = [
    { label: "M", length: Number(form.lengthM) || 54, unit: "inch" },
    { label: "L", length: Number(form.lengthL) || 56, unit: "inch" },
    { label: "XL", length: Number(form.lengthXL) || 58, unit: "inch" },
    { label: "XXL", length: Number(form.lengthXXL) || 60, unit: "inch" },
  ];

  return {
    name: form.name.trim(),
    slug: form.slug.trim(),
    productCode: form.productCode.trim(),
    subcategory: form.subcategory.trim() || "full-cover",
    description: form.description.trim(),
    fabric: form.fabric.trim(),
    pricing: {
      regularPrice: Number(form.regularPrice) || 0,
      discountPrice: Number(form.discountPrice) || 0,
      currency: "BDT",
    },
    lengthSizes,
    sizeGuide: {
      lengthLabel: "Body Length",
      unit: "inch",
      note: form.sizeGuideNote.trim(),
    },
    colors: [
      {
        name: colorName,
        code: colorCode,
        hex: form.colorHex.trim() || "#0A1628",
        images,
        stock: Number(form.stock) || 0,
        inventory: lengthSizes.map((s) => ({
          length: s.label,
          bodySize: "",
          stock: Math.max(0, Math.floor((Number(form.stock) || 0) / 4)),
        })),
      },
    ],
    isFeatured: form.isFeatured,
    isNewArrival: form.isNewArrival,
    isBestSeller: form.isBestSeller,
    isActive: form.isActive,
  };
}

const input =
  "w-full rounded-xl border border-[#1E2A44] bg-[#0A1628] px-4 py-2.5 text-sm text-[#F5F0E6] outline-none placeholder:text-[#F5F0E6]/30 focus:border-[#C9B896]/50";
const label = "mb-1.5 block text-xs font-medium text-[#F5F0E6]/60";
const section =
  "rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 space-y-4";

export default function ProductForm({ mode = "create", product = null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(() => fromProduct(product));

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      if (name === "name" && mode === "create") {
        next.slug = slugify(value);
      }
      if (name === "colorName" && mode === "create") {
        next.colorCode = slugify(value);
      }
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.slug.trim()) {
      toast.error("Name and slug required");
      return;
    }
    if (!form.imgFront.trim() && !form.imgSide.trim() && !form.imgBack.trim()) {
      toast.error("At least one image URL required");
      return;
    }

    setLoading(true);
    const body = buildPayload(form);

    try {
      if (mode === "edit" && product?._id) {
        await updateProduct(product._id, body);
        toast.success("Product updated");
      } else {
        await createProduct(body);
        toast.success("Product created");
      }
      router.push("/dashboard/admin/products");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Save failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-5">
      {/* Basic */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Basic info</h2>
        <div>
          <label className={label}>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            className={input}
            placeholder="Classic Nida Burkha"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Slug *</label>
            <input
              name="slug"
              value={form.slug}
              onChange={onChange}
              required
              className={input}
              placeholder="classic-nida-burkha"
            />
          </div>
          <div>
            <label className={label}>Product code</label>
            <input
              name="productCode"
              value={form.productCode}
              onChange={onChange}
              className={input}
              placeholder="FBH-26001"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Subcategory</label>
            <input
              name="subcategory"
              value={form.subcategory}
              onChange={onChange}
              className={input}
              placeholder="full-cover"
            />
          </div>
          <div>
            <label className={label}>Fabric</label>
            <input
              name="fabric"
              value={form.fabric}
              onChange={onChange}
              className={input}
              placeholder="Premium Nida"
            />
          </div>
        </div>
        <div>
          <label className={label}>Description</label>
          <textarea
            name="description"
            rows={4}
            value={form.description}
            onChange={onChange}
            className={`${input} resize-none`}
            placeholder="Product description…"
          />
        </div>
      </div>

      {/* Pricing */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Pricing (BDT)</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Regular price</label>
            <input
              name="regularPrice"
              type="number"
              min="0"
              value={form.regularPrice}
              onChange={onChange}
              className={input}
            />
          </div>
          <div>
            <label className={label}>Discount price</label>
            <input
              name="discountPrice"
              type="number"
              min="0"
              value={form.discountPrice}
              onChange={onChange}
              className={input}
            />
          </div>
        </div>
      </div>

      {/* Length sizes */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">
          Length sizes (inch)
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["lengthM", "M"],
            ["lengthL", "L"],
            ["lengthXL", "XL"],
            ["lengthXXL", "XXL"],
          ].map(([name, lab]) => (
            <div key={name}>
              <label className={label}>{lab}</label>
              <input
                name={name}
                type="number"
                value={form[name]}
                onChange={onChange}
                className={input}
              />
            </div>
          ))}
        </div>
        <div>
          <label className={label}>Size guide note</label>
          <input
            name="sizeGuideNote"
            value={form.sizeGuideNote}
            onChange={onChange}
            className={input}
            placeholder="Optional note for customers"
          />
        </div>
      </div>

      {/* Color + images (single color — matches details page) */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">
          Color & images
        </h2>
        <p className="text-[11px] text-[#F5F0E6]/40">
          Details page shows one product view set (front / side / back). Extra
          colors = separate products.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className={label}>Color name</label>
            <input
              name="colorName"
              value={form.colorName}
              onChange={onChange}
              className={input}
              placeholder="Navy Blue"
            />
          </div>
          <div>
            <label className={label}>Color code</label>
            <input
              name="colorCode"
              value={form.colorCode}
              onChange={onChange}
              className={input}
              placeholder="navy-blue"
            />
          </div>
          <div>
            <label className={label}>Hex</label>
            <input
              name="colorHex"
              value={form.colorHex}
              onChange={onChange}
              className={input}
              placeholder="#0A1628"
            />
          </div>
        </div>
        <div>
          <label className={label}>Total stock</label>
          <input
            name="stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={onChange}
            className={input}
          />
        </div>
        <div>
          <label className={label}>Front image URL *</label>
          <input
            name="imgFront"
            value={form.imgFront}
            onChange={onChange}
            className={input}
            placeholder="https://…"
          />
        </div>
        <div>
          <label className={label}>Side image URL</label>
          <input
            name="imgSide"
            value={form.imgSide}
            onChange={onChange}
            className={input}
            placeholder="https://…"
          />
        </div>
        <div>
          <label className={label}>Back image URL</label>
          <input
            name="imgBack"
            value={form.imgBack}
            onChange={onChange}
            className={input}
            placeholder="https://…"
          />
        </div>
      </div>

      {/* Flags */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Flags</h2>
        <div className="flex flex-wrap gap-4 text-sm text-[#F5F0E6]/80">
          {[
            ["isFeatured", "Featured"],
            ["isNewArrival", "New arrival"],
            ["isBestSeller", "Best seller"],
            ["isActive", "Active"],
          ].map(([name, lab]) => (
            <label key={name} className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                name={name}
                checked={form[name]}
                onChange={onChange}
                className="accent-[#C9B896]"
              />
              {lab}
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628] disabled:opacity-60"
        >
          {loading
            ? "Saving…"
            : mode === "edit"
              ? "Update product"
              : "Create product"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/dashboard/admin/products")}
          className="rounded-xl border border-[#1E2A44] px-6 py-2.5 text-sm text-[#F5F0E6]/70"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}