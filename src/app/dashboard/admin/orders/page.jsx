import { getOrders } from "@/lib/api";
import OrdersClient from "./OrdersClient";

export const metadata = {
  title: "Orders | Admin",
};

export default async function AdminOrdersPage({ searchParams }) {
  const params = await searchParams;
  const status = params?.status || "";

  let orders = [];
  let total = 0;
  try {
    const data = await getOrders({
      status: status || undefined,
      limit: 100,
    });
    orders = data?.orders || [];
    total = data?.total ?? orders.length;
  } catch (e) {
    console.error(e);
  }

  return <OrdersClient initialOrders={orders} total={total} statusFilter={status} />;
}