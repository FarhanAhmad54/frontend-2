"use client";

import { motion } from "framer-motion";
import { Star, Heart, ShoppingCart, Eye } from "lucide-react";
import { Product, useCartStore } from "@/lib/store";
import Image from "next/image";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const isInWishlist = useCartStore((s) => s.wishlist.includes(product.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-fmart-gray">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Badge */}
        {product.badge && (
          <div
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white z-10 ${
              product.badge === "Best Seller"
                ? "bg-fmart-blue"
                : product.badge === "New"
                ? "bg-green-500"
                : "bg-fmart-orange"
            }`}
          >
            {product.badge}
          </div>
        )}

        {/* Discount Badge */}
        <div className="absolute top-3 right-3 bg-fmart-orange text-white px-2 py-1 rounded-full text-xs font-bold z-10">
          {product.discount}% OFF
        </div>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center gap-3 z-10"
        >
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ delay: 0.1, duration: 0.3 }}
            onClick={() => addItem(product)}
            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-fmart-orange hover:text-white transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ delay: 0.15, duration: 0.3 }}
            className="w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-fmart-blue hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-20 -mt-8 mr-0 float-right"
          style={{ position: "relative", top: 0, right: 0, opacity: 1 }}
        >
          <Heart
            className={`w-5 h-5 transition-colors cursor-pointer ${
              isInWishlist
                ? "fill-red-500 text-red-500"
                : "text-gray-400 hover:text-red-500"
            }`}
          />
        </button>

        {/* Category */}
        <p className="text-xs text-fmart-orange font-medium uppercase tracking-wider mb-1">
          {product.category}
        </p>

        {/* Name */}
        <h3 className="font-semibold text-fmart-dark text-sm leading-tight mb-2 line-clamp-2 group-hover:text-fmart-blue transition-colors">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-fmart-muted">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-fmart-orange">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-fmart-muted line-through">
            ${product.originalPrice.toFixed(2)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => addItem(product)}
          className="w-full py-2.5 bg-fmart-blue hover:bg-fmart-blue-light text-white font-medium rounded-xl transition-all duration-200 text-sm flex items-center justify-center gap-2 hover:shadow-lg"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}
