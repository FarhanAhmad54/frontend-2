"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function BestSellingProducts() {
  return (
    <section id="shop" className="py-16 sm:py-20 lg:py-24 bg-fmart-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-fmart-dark">
              Best Selling Products
            </h2>
            <div className="w-16 h-1 bg-fmart-orange mt-4 rounded-full" />
            <p className="mt-4 text-fmart-muted text-lg max-w-xl">
              Top picks loved by our customers. Quality guaranteed with
              amazing prices.
            </p>
          </div>
          <button className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-fmart-orange font-semibold hover:text-fmart-orange-light transition-colors group">
            View All
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
