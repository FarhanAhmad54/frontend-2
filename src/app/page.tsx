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
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen bg-background text-foreground"
    >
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
    </motion.div>
  );
}