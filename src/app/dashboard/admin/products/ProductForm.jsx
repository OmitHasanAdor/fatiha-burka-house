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

export default function ProductForm({ mode = "create", product = null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: product?.name || "",
    slug: product?.slug || "",
    productCode: product?.productCode || "",
    subcategory: product?.subcategory || "full-cover",
    description: product?.description || "",
    fabric: product?.fabric || "",
    regularPrice: product?.pricing?.regularPrice || "",
    discountPrice: product?.pricing?.discountPrice || "",
    isFeatured: !!product?.isFeatured,
    isNewArrival: !!product?.isNewArrival,
    isBestSeller: !!product?.isBestSeller,
    isActive: product?.isActive !== false,
  });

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
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.slug) {
      toast.error("Name and slug required");
      return;
    }
    setLoading(true);

    const body = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      productCode: form.productCode.trim(),
      subcategory: form.subcategory.trim(),
      description: form.description.trim(),
      fabric: form.fabric.trim(),
      pricing: {
        regularPrice: Number(form.regularPrice) || 0,
        discountPrice: Number(form.discountPrice) || 0,
        currency: "BDT",
      },
      lengthSizes: product?.lengthSizes || [
        { label: "M", length: 54, unit: "inch" },
        { label: "L", length: 56, unit: "inch" },
        { label: "XL", length: 58, unit: "inch" },
        { label: "XXL", length: 60, unit: "inch" },
      ],
      colors: product?.colors || [],
      isFeatured: form.isFeatured,
      isNewArrival: form.isNewArrival,
      isBestSeller: form.isBestSeller,
      isActive: form.isActive,
    };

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

  const input =
    "w-full rounded-xl border border-[#1E2A44] bg-[#0A1628] px-4 py-2.5 text-sm text-[#F5F0E6] outline-none focus:border-[#C9B896]/50";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl space-y-4 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5 sm:p-6"
    >
      <div>
        <label className="mb-1 block text-xs text-[#F5F0E6]/60">Name *</label>
        <input name="name" value={form.name} onChange={onChange} required className={input} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-[#F5F0E6]/60">Slug *</label>
          <input name="slug" value={form.slug} onChange={onChange} required className={input} />
        </div>
        <div>
          <label className="mb-1 block text-xs text-[#F5F0E6]/60">Product code</label>
          <input name="productCode" value={form.productCode} onChange={onChange} className={input} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs text-[#F5F0E6]/60">Regular price</label>
          <input
            name="regularPrice"
            type="number"
            value={form.regularPrice}
            onChange={onChange}
            className={input}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-[#F5F0E6]/60">Discount price</label>
          <input
            name="discountPrice"
            type="number"
            value={form.discountPrice}
            onChange={onChange}
            className={input}
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs text-[#F5F0E6]/60">Fabric</label>
        <input name="fabric" value={form.fabric} onChange={onChange} className={input} />
      </div>
      <div>
        <label className="mb-1 block text-xs text-[#F5F0E6]/60">Description</label>
        <textarea
          name="description"
          rows={4}
          value={form.description}
          onChange={onChange}
          className={`${input} resize-none`}
        />
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-[#F5F0E6]/80">
        {[
          ["isFeatured", "Featured"],
          ["isNewArrival", "New arrival"],
          ["isBestSeller", "Best seller"],
          ["isActive", "Active"],
        ].map(([name, label]) => (
          <label key={name} className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              name={name}
              checked={form[name]}
              onChange={onChange}
              className="accent-[#C9B896]"
            />
            {label}
          </label>
        ))}
      </div>
      <p className="text-[11px] text-[#F5F0E6]/40">
        Colors & images: add in MongoDB Atlas or extend this form later. Default length sizes are prefilled on create.
      </p>
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628] disabled:opacity-60"
      >
        {loading ? "Saving…" : mode === "edit" ? "Update product" : "Create product"}
      </button>
    </form>
  );
}