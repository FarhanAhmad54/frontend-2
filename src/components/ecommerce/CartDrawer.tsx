"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartStore } from "@/lib/store";

export default function CartDrawer() {
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, totalPrice } =
    useCartStore();

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 270, damping: 30 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-[linear-gradient(180deg,_#ffffff_0%,_#f8fafc_100%)] shadow-[0_10px_80px_-25px_rgba(15,23,42,0.7)]"
          >
            <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                    Your Cart
                  </h2>
                  <p className="text-xs text-slate-500">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-slate-100 text-slate-500">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-slate-900">Cart is empty</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Add products to start checkout.
                  </p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      document
                        .getElementById("shop")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="mt-5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.article
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-medium text-slate-900">
                            {item.product.name}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-slate-800">
                            ${item.product.price.toFixed(2)}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1">
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity - 1)
                                }
                                className="grid h-7 w-7 place-items-center rounded-full text-slate-600 transition-colors hover:bg-white"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-slate-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.quantity + 1)
                                }
                                className="grid h-7 w-7 place-items-center rounded-full text-slate-600 transition-colors hover:bg-white"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="grid h-8 w-8 place-items-center rounded-full text-rose-500 transition-colors hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 ? (
              <footer className="border-t border-slate-200 bg-white px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-600">Subtotal</p>
                  <p className="text-2xl font-semibold tracking-tight text-slate-900">
                    ${totalPrice().toFixed(2)}
                  </p>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  Taxes and shipping calculated at checkout.
                </p>

                <button className="mt-4 h-11 w-full rounded-full bg-slate-900 text-sm font-semibold text-white transition-colors hover:bg-slate-800">
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-3 h-10 w-full rounded-full border border-slate-200 bg-white text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                  Continue Shopping
                </button>
              </footer>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
