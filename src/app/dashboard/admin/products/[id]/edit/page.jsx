import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import ProductForm from "../../ProductForm";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getProductById(id) {
  const res = await fetch(`${API_URL}/products/id/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

async function EditProductInner({ id }) {
  // cacheComponents: mark this render as request-time
  await connection();

  const product = await getProductById(id).catch(() => null);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9B896]">
          Catalog
        </p>
        <h1 className="mt-1 font-serif text-2xl text-[#F5F0E6]">
          Edit product
        </h1>
        <p className="mt-1 text-sm text-[#F5F0E6]/50">{product.name}</p>
      </div>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}

function EditFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#C9B896]/30 border-t-[#C9B896]" />
    </div>
  );
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    return {
      title: product
        ? `Edit ${product.name} | Admin`
        : "Edit product | Admin",
    };
  } catch {
    return { title: "Edit product | Admin" };
  }
}

export default async function EditProductPage({ params }) {
  const { id } = await params;

  return (
    <Suspense fallback={<EditFallback />}>
      <EditProductInner id={id} />
    </Suspense>
  );
}