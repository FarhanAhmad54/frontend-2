"use client";

import { motion } from "framer-motion";
import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "Express Shipping",
    description: "Free delivery on orders above $50",
    color: "text-brand-600 dark:text-brand-400",
    bg: "bg-brand-50 dark:bg-brand-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Payments",
    description: "Bank-grade encrypted checkout",
    color: "text-success dark:text-emerald-400",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day no-hassle replacement",
    color: "text-accent-600 dark:text-accent-400",
    bg: "bg-accent-50 dark:bg-accent-500/10",
  },
  {
    icon: Headset,
    title: "Concierge Support",
    description: "Expert support 24/7",
    color: "text-info dark:text-blue-400",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
];

export default function TrustBadges() {
  return (
    <section className="relative bg-muted/50 py-10 sm:py-14 dark:bg-surface/50">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:bg-card"
          >
            <div
              className={`grid h-10 w-10 place-items-center rounded-xl ${badge.bg}`}
            >
              <badge.icon className={`h-5 w-5 ${badge.color}`} />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-foreground sm:text-base">
              {badge.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {badge.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}