"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Deals", href: "/#deals" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.totalItems);
  const wishlist = useCartStore((s) => s.wishlist);
  const toggleCart = useCartStore((s) => s.toggleCart);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const quickSearchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return products
      .filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query)
      )
      .slice(0, 4);
  }, [searchQuery]);

  const navBg =
    isScrolled || !isHome
      ? "border-border bg-surface/90 shadow-xl shadow-brand-900/5 backdrop-blur-xl dark:bg-surface/90 dark:border-border"
      : "border-white/15 bg-brand-900/30 backdrop-blur-lg dark:bg-brand-900/40";

  const navText =
    isScrolled || !isHome
      ? "text-foreground hover:bg-muted"
      : "text-white/90 hover:bg-white/10 hover:text-white";

  const iconClass =
    isScrolled || !isHome
      ? "text-foreground hover:bg-muted"
      : "text-white hover:bg-white/15";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${navBg}`}
      >
        <div className="flex h-16 items-center justify-between px-3 sm:px-5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="F MART"
              width={122}
              height={40}
              className={`h-9 w-auto object-contain ${
                !isScrolled && isHome
                  ? "brightness-0 invert"
                  : "dark:brightness-0 dark:invert"
              }`}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-300 ${navText} ${
                    isActive && (isScrolled || !isHome)
                      ? "!text-accent-500 font-semibold"
                      : isActive && !isScrolled && isHome
                      ? "!text-accent-300 font-semibold"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsSearchOpen((open) => !open);
                  if (isSearchOpen) setSearchQuery("");
                }}
                aria-label="Search"
                className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${iconClass}`}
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
                    className="absolute right-0 top-12 w-[19rem] overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl dark:bg-surface"
                  >
                    <div className="border-b border-border p-3">
                      <input
                        type="text"
                        placeholder="Search products"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        className="h-10 w-full rounded-xl border border-border bg-muted px-3 text-sm text-foreground outline-none transition-all input-glow focus:bg-surface"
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
                            className="flex items-center justify-between rounded-xl px-3 py-2 transition-colors hover:bg-muted"
                          >
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {product.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {product.category}
                              </p>
                            </div>
                            <ChevronDown className="h-4 w-4 -rotate-90 text-muted-foreground" />
                          </Link>
                        ))
                      ) : (
                        <p className="px-3 py-4 text-sm text-muted-foreground">
                          Search by product or category.
                        </p>
                      )}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <ThemeToggle
              className={
                !isScrolled && isHome
                  ? "!border-white/20 !bg-white/10 !text-white hover:!bg-white/20"
                  : ""
              }
            />

            {/* Wishlist */}
            <Link
              href="/shop"
              aria-label="Wishlist"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${iconClass}`}
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-error text-[10px] font-semibold text-white">
                  {wishlist.length}
                </span>
              ) : null}
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              aria-label="Cart"
              className={`relative grid h-10 w-10 place-items-center rounded-full transition-all duration-300 ${iconClass}`}
            >
              <ShoppingCart className="h-4 w-4" />
              {totalItems() > 0 ? (
                <motion.span
                  key={totalItems()}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent-500 px-1 text-[10px] font-semibold text-white"
                >
                  {totalItems()}
                </motion.span>
              ) : null}
            </button>

            {/* Account */}
            <Link
              href="/login"
              aria-label="Account"
              className={`hidden h-10 w-10 place-items-center rounded-full transition-all duration-300 sm:grid ${iconClass}`}
            >
              <User className="h-4 w-4" />
            </Link>

            {/* Mobile Menu */}
            <button
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Menu"
              className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-300 lg:hidden ${iconClass}`}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden border-t border-border bg-surface/95 backdrop-blur dark:bg-surface/95"
            >
              <div className="space-y-1 p-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-muted ${
                      pathname === item.href
                        ? "text-accent-500 bg-accent-50 dark:bg-accent-500/10"
                        : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted sm:hidden"
                >
                  Login / Sign Up
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
