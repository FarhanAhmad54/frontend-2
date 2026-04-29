"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ElementType } from "react";
import {
  Dumbbell,
  Gamepad2,
  Headphones,
  Home,
  Shirt,
  Sparkles,
} from "lucide-react";
import { categories } from "@/lib/data";

const iconMap: Record<string, ElementType> = {
  headphones: Headphones,
  shirt: Shirt,
  home: Home,
  sparkles: Sparkles,
  dumbbell: Dumbbell,
  "gamepad-2": Gamepad2,
};

export default function CategorySection() {
  return (
    <section id="categories" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-500">
              Category Explorer
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Browse by lifestyle
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Discover curated categories designed around real use cases, not just
            product tags.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] ?? Sparkles;

            return (
              <motion.article
                key={category.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated dark:bg-card"
              >
                <Link href="/shop" className="block">
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-brand-900/10 to-transparent" />

                    <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-surface/90 text-brand-600 shadow-md backdrop-blur dark:bg-surface/80 dark:text-brand-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                      {category.count} products
                    </p>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-foreground">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Shop modern picks tailored for this category.
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}