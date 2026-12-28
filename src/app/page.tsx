import { getProducts } from "@/lib/action/products";
import { Product } from "./components/type";
import HeroSlider from "./components/Home/HeroSlider";
import HowItWorks from "./components/Home/HowItWorks";
import FeaturedProducts from "./components/Home/FeaturedProducts";
import SpecialOffers from "./components/Home/SpecialOffers";
import WhyChooseUs from "./components/Home/WhyChooseUs";
import CategoriesSection from "./components/Home/CategoriesSection";
import CustomerReviews from "./components/Home/CustomerReviews";
import CtaBanner from "./components/Home/CtaBanner";

export default async function Home() {
  const data = await getProducts();
  const products: Product[] = Array.isArray(data) ? data : [];

  return (
    <div className="w-full">
      {/* 1. Hero Section with 3 Sliders */}
      <HeroSlider />

      {/* 2. GreenBasket Introduction & How It Works */}
      <HowItWorks />

      {/* 3. Dynamic Featured Products */}
      <FeaturedProducts products={products} />

      {/* 4. Special Offers (Active Discounts) */}
      <SpecialOffers products={products} />

      {/* 5. Why Choose GreenBasket */}
      <WhyChooseUs />

      {/* 6. Additional Section: Shop by Category */}
      <CategoriesSection />

      {/* 7. Additional Section: Customer Reviews */}
      <CustomerReviews />

      {/* 8. Additional Section: Call To Action Banner */}
      <CtaBanner />
    </div>
  );
}
