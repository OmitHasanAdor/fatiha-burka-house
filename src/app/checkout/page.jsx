import CheckoutClient from "./CheckoutClient";

export const metadata = {
  title: "Checkout | Fatiha Burka House",
  description: "Complete your order — cash on delivery available.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}