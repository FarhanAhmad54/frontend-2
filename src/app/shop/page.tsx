"use client";

import { useState, useMemo } from "react";
import Header from "@/components/ecommerce/Header";
import Footer from "@/components/ecommerce/Footer";
import CartDrawer from "@/components/ecommerce/CartDrawer";
import ProductCard from "@/components/ecommerce/ProductCard";
import { products } from "@/lib/data";
import { motion } from "framer-motion";
import { ChevronDown, Filter, SlidersHorizontal } from "lucide-react";

const categories = ["All", "Electronics", "Fashion", "Home & Kitchen", "Beauty", "Sports"];
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Top Rated"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort] = useState("Featured");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (activeSort === "Price: Low to High") {
      result.sort((a, b) => a.price - b.price);
    } else if (activeSort === "Price: High to Low") {
      result.sort((a, b) => b.price - a.price);
    } else if (activeSort === "Top Rated") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, activeSort]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Shop All Products</h1>
              <p className="mt-2 text-sm text-muted-foreground">Showing {filteredProducts.length} results</p>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted lg:hidden"
              >
                <Filter className="h-4 w-4" />
                Filters
              </button>
              <div className="relative">
                <select 
                  value={activeSort}
                  onChange={(e) => setActiveSort(e.target.value)}
                  className="h-10 appearance-none rounded-xl border border-border bg-card pl-4 pr-10 text-sm font-medium outline-none transition-colors hover:bg-muted focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row">
            {/* Sidebar */}
            <aside className={`w-full shrink-0 lg:block lg:w-64 ${isMobileFiltersOpen ? 'block' : 'hidden'}`}>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center gap-2 pb-4 border-b border-border">
                  <SlidersHorizontal className="h-5 w-5 text-brand-600" />
                  <h3 className="font-semibold text-foreground">Categories</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        onClick={() => setActiveCategory(category)}
                        className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          activeCategory === category
                            ? 'bg-brand-50 text-brand-700 font-medium dark:bg-brand-500/10 dark:text-brand-300'
                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1">
              <motion.div 
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
              
              {/* Pagination (Visual only for now) */}
              <div className="mt-12 flex justify-center">
                <div className="flex items-center gap-2">
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-50" disabled>
                    &lt;
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-brand">
                    1
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card transition-colors hover:bg-muted">
                    2
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition-colors hover:bg-muted">
                    &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
