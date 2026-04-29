"use client";

import { useState, useEffect } from "react";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  User,
} from "lucide-react";
import { useCartStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", section: "home" },
  { label: "Shop", section: "shop" },
  { label: "Deals", section: "deals" },
  { label: "About Us", section: "about" },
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
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-fmart-blue"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Image
                src="/logo.png"
                alt="F MART"
                width={140}
                height={45}
                className="h-9 lg:h-11 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.section}
                  onClick={() => scrollToSection(item.section)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                    isScrolled
                      ? "text-fmart-dark hover:text-fmart-orange hover:bg-fmart-gray"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("categories")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                  isScrolled
                    ? "text-fmart-dark hover:text-fmart-orange hover:bg-fmart-gray"
                    : "text-white/90 hover:text-white"
                }`}
              >
                All Categories
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search */}
              <div className="relative">
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 220, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute right-10 top-1/2 -translate-y-1/2 overflow-hidden"
                    >
                      <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white text-fmart-dark focus:outline-none focus:ring-2 focus:ring-fmart-orange/50 focus:border-fmart-orange"
                        autoFocus
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                <button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`p-2 rounded-lg transition-all duration-200 ${
                    isScrolled
                      ? "text-fmart-dark hover:bg-fmart-gray hover:text-fmart-orange"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>

              {/* Wishlist */}
              <button
                onClick={() => scrollToSection("shop")}
                className={`p-2 rounded-lg transition-all duration-200 relative ${
                  isScrolled
                    ? "text-fmart-dark hover:bg-fmart-gray hover:text-fmart-orange"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-fmart-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button
                onClick={toggleCart}
                className={`p-2 rounded-lg transition-all duration-200 relative ${
                  isScrolled
                    ? "text-fmart-dark hover:bg-fmart-gray hover:text-fmart-orange"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems() > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-fmart-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems()}
                  </motion.span>
                )}
              </button>

              {/* User */}
              <button
                className={`hidden sm:flex p-2 rounded-lg transition-all duration-200 ${
                  isScrolled
                    ? "text-fmart-dark hover:bg-fmart-gray hover:text-fmart-orange"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <User className="w-5 h-5" />
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-lg transition-all duration-200 ${
                  isScrolled
                    ? "text-fmart-dark hover:bg-fmart-gray"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.section}
                    onClick={() => scrollToSection(item.section)}
                    className="block w-full text-left px-4 py-3 rounded-lg text-fmart-dark font-medium hover:bg-fmart-gray hover:text-fmart-orange transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("categories")}
                  className="flex items-center justify-between w-full text-left px-4 py-3 rounded-lg text-fmart-dark font-medium hover:bg-fmart-gray hover:text-fmart-orange transition-colors"
                >
                  All Categories
                  <ChevronDown className="w-4 h-4" />
                </button>
                <div className="pt-2 border-t border-gray-100">
                  <div className="relative px-4">
                    <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 text-sm text-fmart-dark focus:outline-none focus:ring-2 focus:ring-fmart-orange/50"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
