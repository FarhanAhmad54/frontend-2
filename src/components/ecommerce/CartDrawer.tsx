"use client";

import Image from "next/image";
import Link from "next/link";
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
            className="fixed inset-0 z-50 bg-brand-900/55 backdrop-blur-sm dark:bg-black/60"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 270, damping: 30 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-elevated"
          >
            <header className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full gradient-brand text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-foreground sm:text-base">
                    Your Cart
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-muted text-muted-foreground">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-foreground">
                    Cart is empty
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add products to start checkout.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-5 rounded-full gradient-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:shadow-brand"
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
                        className="flex gap-3 rounded-2xl border border-border bg-card p-3 dark:bg-card"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-medium text-foreground">
                            {item.product.name}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-accent-500">
                            ${item.product.price.toFixed(2)}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-border bg-muted p-1 dark:bg-surface-elevated">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1
                                  )
                                }
                                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-semibold text-foreground">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1
                                  )
                                }
                                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="grid h-8 w-8 place-items-center rounded-full text-error transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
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
              <footer className="border-t border-border bg-card px-5 py-5 sm:px-6 dark:bg-card">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    Subtotal
                  </p>
                  <p className="text-2xl font-semibold tracking-tight text-foreground">
                    ${totalPrice().toFixed(2)}
                  </p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Taxes and shipping calculated at checkout.
                </p>

                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 flex h-11 w-full items-center justify-center rounded-full gradient-brand text-sm font-semibold text-white transition-all hover:shadow-brand"
                >
                  View Cart & Checkout
                </Link>
                <button
                  onClick={() => setCartOpen(false)}
                  className="mt-3 h-10 w-full rounded-full border border-border bg-surface text-sm font-medium text-muted-foreground transition-colors hover:bg-muted dark:bg-card"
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
