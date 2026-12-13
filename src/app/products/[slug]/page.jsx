import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/api"; // or your fetch helper
import ProductDetailsClient from "./ProductDetailsClient";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) return { title: "Product | Fatiha Burka House" };
  return {
    title: `${product.name} | Fatiha Burka House`,
    description: product.description?.slice(0, 160) || "Modest fashion — grace in every fold.",
  };
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) notFound();
  return <ProductDetailsClient product={product} />;
}