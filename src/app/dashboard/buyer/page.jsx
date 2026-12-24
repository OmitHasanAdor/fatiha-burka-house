import { headers } from "next/headers";
import { auth } from "@/app/lib/auth"; // tomar auth path
import BuyerHomeClient from "./BuyerHomeClient";
import { getOrders } from "@/lib/api";

export const metadata = {
  title: "Overview",
};

export default async function BuyerDashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user || null;
  let orders = [];

  // Order history: email match (guest order e email thakle)
  try {
    if (user?.email) {
      const data = await getOrders({ email: user.email, limit: 20 });
      orders = data?.orders || data || [];
    }
  } catch {
    orders = [];
  }

  return <BuyerHomeClient user={user} orders={orders} />;
}