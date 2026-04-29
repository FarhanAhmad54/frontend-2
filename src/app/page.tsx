"use client";

import AboutSection from "@/components/ecommerce/AboutSection";
import BestSellingProducts from "@/components/ecommerce/BestSellingProducts";
import BigDealsSection from "@/components/ecommerce/BigDealsSection";
import CartDrawer from "@/components/ecommerce/CartDrawer";
import CategorySection from "@/components/ecommerce/CategorySection";
import Footer from "@/components/ecommerce/Footer";
import Header from "@/components/ecommerce/Header";
import HeroSection from "@/components/ecommerce/HeroSection";
import TrustBadges from "@/components/ecommerce/TrustBadges";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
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