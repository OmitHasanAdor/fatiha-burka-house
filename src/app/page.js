import Banner from "@/components/Banner";
import OurProducts from "@/components/OurProducts";
import FeaturedProducts from "@/components/FeaturedProducts";
import WhatIsFatiha from "@/components/WhatIsFatiha";
import WhyFatiha from "@/components/WhyFatiha";
import FAQ from "@/components/FAQ";

export const metadata = {
  title: "Fatiha Burka House | Grace in Every Fold",
  description:
    "Premium modest fashion and burka collections in Gazipur — elegance, comfort, and cash on delivery.",
};

export default function HomePage() {
  return (
    <>
      <Banner />
      <OurProducts />
      <FeaturedProducts />
      <WhatIsFatiha />
      <WhyFatiha />
      <FAQ />
    </>
  );
}