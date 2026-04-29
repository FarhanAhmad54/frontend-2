"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { products } from "@/lib/data";
import { useCartStore } from "@/lib/store";

const navItems = [
  { label: "Home", section: "home" },
  { label: "Shop", section: "shop" },
  { label: "Categories", section: "categories" },
  { label: "Deals", section: "deals" },
  { label: "About", section: "about" },
  { label: "Contact", section: "contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const totalItems = useCartStore((s) => s.totalItems);
  const wishlist = useCartStore((s) => s.wishlist);
  const toggleCart = useCartStore((s) => s.toggleCart);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const quickSearchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return [];
    }

    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      )
      .slice(0, 4);
  }, [searchQuery]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          isScrolled
            ? "border-slate-200/80 bg-white/90 shadow-xl shadow-slate-900/10 backdrop-blur-xl"
            : "border-white/25 bg-slate-900/30 backdrop-blur-lg"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-3 sm:px-5">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="F MART"
              width={122}
              height={40}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.section}
                onClick={() => scrollToSection(item.section)}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ${
                  isScrolled
                    ? "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                    : "text-slate-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button
                onClick={() => {
                  setIsSearchOpen((open) => !open);
                  if (isSearchOpen) {
                    setSearchQuery("");
                  }
                }}
                aria-label="Search"
                className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${
                  isScrolled
                    ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    : "text-white hover:bg-white/15"
                }`}
              >
                <Search className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {isSearchOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-12 w-[19rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                  >
                    <div className="border-b border-slate-100 p-3">
                      <input
                        type="text"
                        placeholder="Search products"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none ring-0 transition-all focus:border-slate-300 focus:bg-white"
                        autoFocus
                      />
                    </div>
                    <div className="max-h-72 overflow-y-auto p-2">
                      {quickSearchResults.length > 0 ? (
                        quickSearchResults.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            onClick={() => {
                              setIsSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center justify-between rounded-xl px-3 py-2 transition-colors hover:bg-slate-100"
                          >
                            <div>
                              <p className="text-sm font-medium text-slate-900">
                                {product.name}
                              </p>
                              <p className="text-xs text-slate-500">
                                {product.category}
                              </p>
                            </div>
                            <ChevronDown className="h-4 w-4 -rotate-90 text-slate-400" />
                          </Link>
                        ))
                      ) : (
                        <p className="px-3 py-4 text-sm text-slate-500">
                          Search by product or category.
                        </p>
                      )}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <button
              onClick={() => scrollToSection("shop")}
              aria-label="Wishlist"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${
                isScrolled
                  ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              ) : null}
            </button>

            <button
              onClick={toggleCart}
              aria-label="Cart"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${
                isScrolled
                  ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems() > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-orange-500 px-1 text-[10px] font-semibold text-white">
                  {totalItems()}
                </span>
              ) : null}
            </button>

            <button
              aria-label="Account"
              className={`hidden h-10 w-10 place-items-center rounded-full transition-all duration-300 sm:grid ${
                isScrolled
                  ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  : "text-white hover:bg-white/15"
              }`}
            >
              <User className="h-4 w-4" />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Menu"
              className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 lg:hidden ${
                isScrolled
                  ? "text-slate-700 hover:bg-slate-100"
                  : "text-white hover:bg-white/15"
              }`}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur"
            >
              <div className="space-y-1 p-3">
                {navItems.map((item) => (
                  <button
                    key={item.section}
                    onClick={() => scrollToSection(item.section)}
                    className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
