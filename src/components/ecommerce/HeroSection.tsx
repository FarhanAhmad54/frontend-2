"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, ShoppingBag, Sparkles, Star } from "lucide-react";
import { products } from "@/lib/data";
import { useCartStore } from "@/lib/store";

const heroProducts = products.slice(0, 3);

export default function HeroSection() {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <section
      id="home"
      className="relative overflow-hidden gradient-hero pb-20 pt-28 sm:pb-24 sm:pt-32"
    >
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-8 h-56 w-56 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute right-[10%] top-16 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="absolute bottom-8 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-brand-300/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-300">
            <Sparkles className="h-3.5 w-3.5" />
            Smart Choice, Better Life
          </div>

          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Premium essentials for{" "}
            <span className="text-accent-400">modern living.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Discover curated tech, fashion, and lifestyle products with clean
            design, verified quality, and lightning-fast delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-500 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-lg hover:shadow-accent-500/30"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </Link>

            <button
              onClick={() =>
                document
                  .getElementById("deals")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20"
            >
              <Play className="h-4 w-4" />
              Explore Deals
            </button>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: "Global orders", value: "120K+" },
              { label: "Fast dispatch", value: "24h" },
              { label: "Average rating", value: "4.8" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur"
              >
                <p className="text-xl font-semibold">{stat.value}</p>
                <p className="mt-1 text-xs text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {heroProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 + index * 0.08 }}
              className={`group overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-lg transition-transform duration-300 hover:-translate-y-1 ${
                index === 0 ? "sm:col-span-2" : ""
              }`}
            >
              <Link href={`/product/${product.id}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-800/80">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={index === 0}
                  />
                </div>
              </Link>

              <div className="mt-3 flex items-start justify-between gap-3 text-white">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-slate-300">
                    {product.category}
                  </p>
                  <Link href={`/product/${product.id}`}>
                    <h3 className="mt-1 line-clamp-1 text-sm font-semibold sm:text-base">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-1 text-accent-300">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={`hero-star-${product.id}-${starIdx}`}
                        className={`h-3.5 w-3.5 ${
                          starIdx < Math.round(product.rating)
                            ? "fill-current"
                            : "text-slate-500"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-semibold">
                    ${product.price.toFixed(2)}
                  </p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addItem(product)}
                    className="mt-2 inline-flex h-9 items-center gap-1 rounded-full bg-accent-500 px-3 text-xs font-semibold text-white transition-all hover:bg-accent-600"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}

          <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur sm:col-span-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
              <Sparkles className="h-4 w-4 text-accent-300" />
              Weekly curated drop
            </div>
            <p className="mt-2 text-sm text-slate-300">
              New releases every Friday with premium launch pricing and priority
              shipping.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
