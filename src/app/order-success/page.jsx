import OrderSuccessClient from "./OrderSuccessClient";

export const metadata = {
  title: "Order placed | Fatiha Burka House",
  description: "Thank you for your order.",
  robots: { index: false, follow: false },
};

export default async function OrderSuccessPage({ searchParams }) {
  const params = await searchParams;
  const orderId = params?.orderId || "";

  return <OrderSuccessClient orderId={orderId} />;
}