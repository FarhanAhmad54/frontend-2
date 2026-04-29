"use client";

import { motion } from "framer-motion";
import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "Express Shipping",
    description: "Free delivery on orders above $50",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Payments",
    description: "Bank-grade encrypted checkout",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day no-hassle replacement",
  },
  {
    icon: Headset,
    title: "Concierge Support",
    description: "Expert support 24/7",
  },
];

export default function TrustBadges() {
  return (
    <section className="relative bg-slate-50/80 py-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {badges.map((badge, index) => (
          <motion.div
            key={badge.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_20px_45px_-35px_rgba(15,23,42,0.45)]"
          >
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-700">
              <badge.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-slate-900 sm:text-base">
              {badge.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {badge.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}