import { getAdminStats, getOrders, getProducts } from "@/lib/api";
import AdminOverviewClient from "./AdminOverviewClient";

export const metadata = {
  title: "Overview | Admin",
};

export default async function AdminOverviewPage() {
  let stats = { products: 0, orders: 0, pendingOrders: 0, lowStock: 0 };
  let recentOrders = [];
  let recentProducts = [];

  try {
    const [s, ordersRes, products] = await Promise.all([
      getAdminStats().catch(() => stats),
      getOrders({ limit: 5 }).catch(() => ({ orders: [] })),
      getProducts({ limit: 5 }).catch(() => []),
    ]);
    stats = s || stats;
    recentOrders = ordersRes?.orders || [];
    recentProducts = Array.isArray(products) ? products : [];
  } catch (e) {
    console.error(e);
  }

  return (
    <AdminOverviewClient
      stats={stats}
      recentOrders={recentOrders}
      recentProducts={recentProducts}
    />
  );
}