import Banner from "@/components/Banner";
import FeaturedProducts from "@/components/FeaturedProducts";

export const metadata = {
  title: "Fatiha Burka House | Grace in Every Fold",
  description:
    "Premium modest fashion and burka collections — elegance, comfort, and grace.",
};

export default function HomePage() {
  return (
    <>
      <Banner />
      <FeaturedProducts />
    </>
  );
}