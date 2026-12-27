"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FiUpload, FiLoader } from "react-icons/fi";
import { createProduct, updateProduct } from "@/lib/api";
import { uploadToCloudinary } from "@/lib/cloudinary";

function slugify(text) {
  return String(text)
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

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
  const colorCode = form.colorCode.trim() || slugify(colorName) || "default";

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
  "space-y-4 rounded-2xl border border-[#1E2A44] bg-[#0B1A2E] p-5";

function ImageField({ labelText, field, form, setForm, uploading, setUploading }) {
  const url = form[field];
  const busy = uploading === field;

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Max 8MB");
      return;
    }

    setUploading(field);
    try {
      const secureUrl = await uploadToCloudinary(file);
      setForm((prev) => ({ ...prev, [field]: secureUrl }));
      toast.success("Image uploaded");
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(null);
    }
  };

  return (
    <div>
      <label className={label}>{labelText}</label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-[#1E2A44] bg-[#132038]">
          {url ? (
            <Image
              src={url}
              alt=""
              fill
              className="object-cover"
              sizes="96px"
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[10px] text-[#F5F0E6]/30">
              No image
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#C9B896]/40 bg-[#C9B896]/10 px-3 py-2 text-xs font-medium text-[#C9B896] hover:bg-[#C9B896]/20">
            {busy ? (
              <FiLoader className="h-4 w-4 animate-spin" />
            ) : (
              <FiUpload className="h-4 w-4" />
            )}
            {busy ? "Uploading…" : "Upload from device"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={!!uploading}
              onChange={onFile}
            />
          </label>
          <input
            value={url}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, [field]: e.target.value }))
            }
            className={input}
            placeholder="Or paste image URL"
          />
        </div>
      </div>
    </div>
  );
}

export default function ProductForm({ mode = "create", product = null }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(null);
  const [form, setForm] = useState(() => fromProduct(product));

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      if (name === "name" && mode === "create") next.slug = slugify(value);
      if (name === "colorName" && mode === "create")
        next.colorCode = slugify(value);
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
      toast.error("Upload at least one image");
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
          <input name="name" value={form.name} onChange={onChange} required className={input} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Slug *</label>
            <input name="slug" value={form.slug} onChange={onChange} required className={input} />
          </div>
          <div>
            <label className={label}>Product code</label>
            <input name="productCode" value={form.productCode} onChange={onChange} className={input} />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Subcategory</label>
            <input name="subcategory" value={form.subcategory} onChange={onChange} className={input} />
          </div>
          <div>
            <label className={label}>Fabric</label>
            <input name="fabric" value={form.fabric} onChange={onChange} className={input} />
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
          />
        </div>
      </div>

      {/* Pricing */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Pricing (BDT)</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={label}>Regular price</label>
            <input name="regularPrice" type="number" min="0" value={form.regularPrice} onChange={onChange} className={input} />
          </div>
          <div>
            <label className={label}>Discount price</label>
            <input name="discountPrice" type="number" min="0" value={form.discountPrice} onChange={onChange} className={input} />
          </div>
        </div>
      </div>

      {/* Length */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Length sizes (inch)</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["lengthM", "M"],
            ["lengthL", "L"],
            ["lengthXL", "XL"],
            ["lengthXXL", "XXL"],
          ].map(([name, lab]) => (
            <div key={name}>
              <label className={label}>{lab}</label>
              <input name={name} type="number" value={form[name]} onChange={onChange} className={input} />
            </div>
          ))}
        </div>
        <div>
          <label className={label}>Size guide note</label>
          <input name="sizeGuideNote" value={form.sizeGuideNote} onChange={onChange} className={input} />
        </div>
      </div>

      {/* Color + Cloudinary images */}
      <div className={section}>
        <h2 className="text-sm font-semibold text-[#C9B896]">Color & images</h2>
        <p className="text-[11px] text-[#F5F0E6]/40">
          Upload from phone/laptop gallery (Cloudinary) or paste a URL.
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className={label}>Color name</label>
            <input name="colorName" value={form.colorName} onChange={onChange} className={input} placeholder="Navy Blue" />
          </div>
          <div>
            <label className={label}>Color code</label>
            <input name="colorCode" value={form.colorCode} onChange={onChange} className={input} placeholder="navy-blue" />
          </div>
          <div>
            <label className={label}>Hex</label>
            <input name="colorHex" value={form.colorHex} onChange={onChange} className={input} />
          </div>
        </div>
        <div>
          <label className={label}>Total stock</label>
          <input name="stock" type="number" min="0" value={form.stock} onChange={onChange} className={input} />
        </div>

        <ImageField
          labelText="Front image *"
          field="imgFront"
          form={form}
          setForm={setForm}
          uploading={uploading}
          setUploading={setUploading}
        />
        <ImageField
          labelText="Side image"
          field="imgSide"
          form={form}
          setForm={setForm}
          uploading={uploading}
          setUploading={setUploading}
        />
        <ImageField
          labelText="Back image"
          field="imgBack"
          form={form}
          setForm={setForm}
          uploading={uploading}
          setUploading={setUploading}
        />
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
          disabled={loading || !!uploading}
          className="rounded-xl bg-[#C9B896] px-6 py-2.5 text-sm font-semibold text-[#0A1628] disabled:opacity-60"
        >
          {loading ? "Saving…" : mode === "edit" ? "Update product" : "Create product"}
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