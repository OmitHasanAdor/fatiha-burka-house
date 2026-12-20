import { getProducts } from "@/lib/api";
import ProductsAdminClient from "./ProductsAdminClient";

export const metadata = {
  title: "Products | Admin",
};

export default async function AdminProductsPage() {
  let products = [];
  try {
    products = await getProducts({ limit: 100 });
  } catch (e) {
    console.error(e);
  }
  return <ProductsAdminClient initialProducts={products} />;
}