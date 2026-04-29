"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import Image from "next/image";

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-fmart-blue" />
                <h2 className="text-lg font-bold text-fmart-dark">
                  Your Cart ({items.length} {items.length === 1 ? "item" : "items"})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="w-10 h-10 rounded-full bg-fmart-gray flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5 text-fmart-dark" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="w-20 h-20 bg-fmart-gray rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-8 h-8 text-fmart-muted" />
                  </div>
                  <p className="text-fmart-dark font-semibold">
                    Your cart is empty
                  </p>
                  <p className="text-fmart-muted text-sm mt-1">
                    Add some products to get started
                  </p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      document
                        .getElementById("shop")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-6 px-6 py-2.5 bg-fmart-orange text-white rounded-xl font-medium text-sm hover:bg-fmart-orange-light transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="flex gap-4 p-3 bg-fmart-gray rounded-xl"
                      >
                        {/* Product Image */}
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-fmart-dark text-sm truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-fmart-orange font-bold mt-1">
                            ${item.product.price.toFixed(2)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-200"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center hover:bg-gray-100 transition-colors border border-gray-200"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center transition-colors"
                            >
                              <Trash2 className="w-4 h-4 text-red-400 hover:text-red-500" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-gray-100 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-fmart-muted font-medium">Subtotal</span>
                  <span className="text-xl font-bold text-fmart-dark">
                    ${totalPrice().toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-fmart-muted">
                  Shipping and taxes calculated at checkout
                </p>
                <button className="w-full py-3.5 bg-fmart-orange hover:bg-fmart-orange-light text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-fmart-orange/25">
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full py-3 text-fmart-muted hover:text-fmart-dark font-medium text-sm transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
