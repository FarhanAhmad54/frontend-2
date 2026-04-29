"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Award, Globe2, Shield, Users } from "lucide-react";

const stats = [
  { icon: Users, value: "50K+", label: "Active Customers" },
  { icon: Globe2, value: "18", label: "Countries Served" },
  { icon: Award, value: "12Y", label: "Retail Excellence" },
  { icon: Shield, value: "99%", label: "Satisfaction Score" },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-muted/50 py-16 sm:py-20 lg:py-24 dark:bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              About F MART
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Retail experience designed for modern customers.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Since 2014, F MART has helped shoppers discover high-quality
              products without the noise. We combine smart curation, clear
              pricing, and premium logistics so every order feels effortless.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every listing is vetted for quality and value. From electronics
              and fashion to wellness and home essentials, we make modern
              shopping faster, cleaner, and more trustworthy.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex min-h-11 items-center rounded-full gradient-brand px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-brand"
            >
              Learn More About Us
            </Link>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat, index) => (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:bg-card"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-brand text-white">
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}