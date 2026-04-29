"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/ecommerce/Header";
import Footer from "@/components/ecommerce/Footer";
import CartDrawer from "@/components/ecommerce/CartDrawer";
import { useCartStore } from "@/lib/store";
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCartStore();
  const subtotal = totalPrice();
  const shipping = subtotal > 50 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Shopping Cart</h1>
          
          {items.length === 0 ? (
            <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-border bg-card py-20 text-center shadow-sm">
              <div className="grid h-20 w-20 place-items-center rounded-full bg-muted text-muted-foreground">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-foreground">Your cart is empty</h2>
              <p className="mt-2 max-w-md text-muted-foreground">Looks like you haven't added anything to your cart yet. Browse our products and find something you love!</p>
              <Link href="/shop" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full gradient-brand px-8 text-sm font-semibold text-white transition-all hover:shadow-brand hover:-translate-y-0.5">
                Start Shopping
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
              {/* Cart Items */}
              <div className="space-y-4">
                <AnimatePresence>
                  {items.map((item, index) => (
                    <motion.div
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex flex-col sm:flex-row gap-5 rounded-3xl border border-border bg-card p-5 shadow-sm"
                    >
                      <Link href={`/product/${item.product.id}`} className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-muted sm:h-32 sm:w-32">
                        <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                      </Link>
                      <div className="flex flex-1 flex-col">
                        <div className="flex justify-between">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{item.product.category}</p>
                            <Link href={`/product/${item.product.id}`} className="mt-1 block text-lg font-semibold text-foreground hover:text-brand-600 transition-colors">
                              {item.product.name}
                            </Link>
                          </div>
                          <p className="text-lg font-bold text-foreground">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{item.product.description}</p>
                        
                        <div className="mt-auto pt-4 flex items-center justify-between">
                          <div className="inline-flex h-10 items-center rounded-full border border-border bg-muted p-1 dark:bg-surface-elevated">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="w-10 text-center text-sm font-semibold text-foreground">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-error transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-border bg-card p-6 shadow-card h-fit lg:sticky lg:top-24"
              >
                <h3 className="text-xl font-bold text-foreground">Order Summary</h3>
                
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({totalItems()} items)</span>
                    <span className="font-semibold text-foreground">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-foreground">
                      {shipping === 0 ? <span className="text-success">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-semibold text-foreground">Calculated at checkout</span>
                  </div>
                  
                  <div className="my-4 border-t border-border pt-4">
                    <div className="flex justify-between">
                      <span className="text-base font-bold text-foreground">Total</span>
                      <span className="text-2xl font-bold tracking-tight text-foreground">${total.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <button className="flex h-12 w-full items-center justify-center gap-2 rounded-full gradient-brand text-sm font-semibold text-white transition-all hover:shadow-brand hover:-translate-y-0.5">
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  
                  <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-success" />
                    Secure encrypted checkout
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
