"use client";

import { motion } from "framer-motion";
import { Award, Globe2, Shield, Users } from "lucide-react";

const stats = [
  { icon: Users, value: "50K+", label: "Active Customers" },
  { icon: Globe2, value: "18", label: "Countries Served" },
  { icon: Award, value: "12Y", label: "Retail Excellence" },
  { icon: Shield, value: "99%", label: "Satisfaction Score" },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-slate-50/80 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              About F MART
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Retail experience designed for modern customers.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Since 2014, F MART has helped shoppers discover high-quality
              products without the noise. We combine smart curation, clear
              pricing, and premium logistics so every order feels effortless.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every listing is vetted for quality and value. From electronics
              and fashion to wellness and home essentials, we make modern
              shopping faster, cleaner, and more trustworthy.
            </p>

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-8 inline-flex min-h-11 items-center rounded-full bg-slate-900 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800"
            >
              Connect With Us
            </button>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat, index) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_25px_50px_-40px_rgba(15,23,42,0.55)]"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900 text-white">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}