"use client";

import Header from "@/components/ecommerce/Header";
import HeroSection from "@/components/ecommerce/HeroSection";
import TrustBadges from "@/components/ecommerce/TrustBadges";
import CategorySection from "@/components/ecommerce/CategorySection";
import BestSellingProducts from "@/components/ecommerce/BestSellingProducts";
import BigDealsSection from "@/components/ecommerce/BigDealsSection";
import AboutSection from "@/components/ecommerce/AboutSection";
import Footer from "@/components/ecommerce/Footer";
import CartDrawer from "@/components/ecommerce/CartDrawer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustBadges />
        <CategorySection />
        <BestSellingProducts />
        <BigDealsSection />
        <AboutSection />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
