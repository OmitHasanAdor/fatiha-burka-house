import { notFound } from "next/navigation";
import ProductForm from "../../ProductForm";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function getProductById(id) {
  // List theke match — backend e GET /products/:id na thakle
  const res = await fetch(`${API_URL}/products?limit=200`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data = await res.json();
  const list = Array.isArray(data) ? data : data.products || [];
  return list.find((p) => String(p._id) === String(id)) || null;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id).catch(() => null);
  return {
    title: product
      ? `Edit ${product.name} | Admin`
      : "Edit product | Admin",
  };
}

export default async function EditProductPage({ params }) {
  const { id } = await params;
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