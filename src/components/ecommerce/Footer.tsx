"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const links = {
  shop: [
    { label: "Best Sellers", href: "/shop" },
    { label: "New Arrivals", href: "/shop" },
    { label: "Deals", href: "/#deals" },
    { label: "All Products", href: "/shop" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/about" },
    { label: "Partners", href: "/about" },
  ],
  support: [
    { label: "Help Center", href: "/contact" },
    { label: "Track Order", href: "/cart" },
    { label: "Returns", href: "/contact" },
    { label: "Privacy Policy", href: "/about" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden gradient-hero text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-brand-400/15 blur-3xl" />
        <div className="absolute right-0 top-24 h-48 w-48 rounded-full bg-accent-400/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-md sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr] lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Join our premium newsletter.
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                Weekly launches, exclusive discounts, and product edits curated
                for modern lifestyles.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@example.com"
                className="h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-slate-400 outline-none transition-colors focus:border-accent-400"
              />
              <button className="h-11 rounded-full bg-accent-500 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-600 hover:shadow-glow">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Links */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src="/logo.png"
              alt="F MART"
              width={132}
              height={42}
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Smart Choice, Better Life. High-quality products delivered fast
              with exceptional customer care.
            </p>

            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-400" />
                123 Commerce St, New York, NY
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent-400" />
                +1 (555) 123-4567
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent-400" />
                support@fmart.com
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
              Shop
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {links.shop.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
              Company
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {links.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
              Support
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {links.support.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-accent-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row">
          <p className="text-sm text-slate-400">
            © 2026 F MART. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
              <button
                key={`social-${index}`}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/5 text-slate-300 transition-all duration-300 hover:border-accent-400/50 hover:bg-accent-500/15 hover:text-accent-300"
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}