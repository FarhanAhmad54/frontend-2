"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  RotateCcw,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { Product } from "@/lib/store";
import { useCartStore } from "@/lib/store";

interface ProductDetailsClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailsClient({
  product,
  relatedProducts,
}: ProductDetailsClientProps) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const wishlist = useCartStore((s) => s.wishlist);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const isInWishlist = useMemo(
    () => wishlist.includes(product.id),
    [wishlist, product.id]
  );

  const addSelectedQuantity = () => {
    for (let i = 0; i < quantity; i += 1) {
      addItem(product);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#e0f2fe_0%,_#f8fafc_28%,_#eef2ff_55%,_#f8fafc_100%)] pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] xl:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-24"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_30px_80px_-40px_rgba(15,23,42,0.45)] backdrop-blur-md">
              <div className="absolute -left-16 top-0 h-44 w-44 rounded-full bg-sky-300/25 blur-3xl" />
              <div className="absolute -bottom-12 right-0 h-36 w-36 rounded-full bg-orange-300/30 blur-3xl" />

              <div className="relative aspect-square overflow-hidden rounded-2xl bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-105 ${
                      selectedColor === color
                        ? "border-slate-900"
                        : "border-white shadow"
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Color ${color}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-[0_30px_80px_-45px_rgba(15,23,42,0.45)] backdrop-blur-md sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
                {product.category}
              </span>
              {product.badge ? (
                <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                  {product.badge}
                </span>
              ) : null}
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                In Stock: {product.stock}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-1.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={`star-${product.id}-${index}`}
                    className={`h-4 w-4 ${
                      index < Math.round(product.rating)
                        ? "fill-current"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-medium text-slate-700">{product.rating}</span>
              <span>({product.reviews} verified reviews)</span>
            </div>

            <div className="mt-6 flex items-end gap-4">
              <div className="text-4xl font-bold tracking-tight text-slate-900">
                ${product.price.toFixed(2)}
              </div>
              <div className="pb-1 text-lg text-slate-400 line-through">
                ${product.originalPrice.toFixed(2)}
              </div>
              <div className="mb-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                Save {product.discount}%
              </div>
            </div>

            <p className="mt-6 text-base leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-7 space-y-3">
              {product.highlights.map((highlight) => (
                <div key={highlight} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span className="text-sm text-slate-700">{highlight}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-1">
                <button
                  onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
                  className="grid h-9 w-9 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-100"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((qty) => Math.min(10, qty + 1))}
                  className="grid h-9 w-9 place-items-center rounded-full text-slate-600 transition-colors hover:bg-slate-100"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={addSelectedQuantity}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-slate-900 px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-6 text-sm font-semibold transition-all duration-300 ${
                  isInWishlist
                    ? "border-rose-200 bg-rose-50 text-rose-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`}
                />
                {isInWishlist ? "Saved" : "Save"}
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                <Truck className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-semibold text-slate-900">Fast Delivery</p>
                <p className="mt-1 text-xs text-slate-600">{product.eta}</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <p className="mt-3 text-sm font-semibold text-slate-900">Secure Checkout</p>
                <p className="mt-1 text-xs text-slate-600">Encrypted payment processing</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4">
                <RotateCcw className="h-5 w-5 text-orange-600" />
                <p className="mt-3 text-sm font-semibold text-slate-900">Easy Returns</p>
                <p className="mt-1 text-xs text-slate-600">30-day replacement policy</p>
              </div>
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900">You may also like</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.id}`}
                  className="group overflow-hidden rounded-2xl border border-white/70 bg-white/85 p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="text-xs uppercase tracking-[0.14em] text-slate-500">
                      {item.category}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-2 text-base font-bold text-slate-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}