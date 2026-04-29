"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/store";
import { useCartStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const isInWishlist = useCartStore((s) => s.wishlist.includes(product.id));

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-[0_25px_60px_-35px_rgba(15,23,42,0.45)] transition-all duration-300 hover:border-slate-300 hover:shadow-[0_35px_80px_-35px_rgba(15,23,42,0.5)]"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-200/45 blur-2xl transition-transform duration-500 group-hover:scale-125" />
      <div className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-orange-200/45 blur-2xl" />

      <div className="relative">
        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-slate-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </Link>

        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-slate-900/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
            {product.badge}
          </span>
        ) : null}

        <span className="absolute right-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg shadow-orange-500/25">
          -{product.discount}%
        </span>

        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-slate-600 shadow-lg transition-all hover:scale-105 hover:text-rose-600"
          aria-label="Toggle wishlist"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isInWishlist ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
        </button>
      </div>

      <div className="relative p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          {product.category}
        </p>

        <Link href={`/product/${product.id}`} className="mt-2 block">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-slate-700">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-amber-500">
            {Array.from({ length: 5 }).map((_, starIdx) => (
              <Star
                key={`star-${product.id}-${starIdx}`}
                className={`h-3.5 w-3.5 ${
                  starIdx < Math.round(product.rating)
                    ? "fill-current"
                    : "text-slate-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-500">({product.reviews})</span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-slate-400 line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => addItem(product)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-slate-800"
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </motion.button>

          <Link
            href={`/product/${product.id}`}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-slate-300 hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" />
            Details
          </Link>
        </div>
      </div>
    </motion.article>
  );
}