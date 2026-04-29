"use client";

import Image from "next/image";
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Category Explorer
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Browse by lifestyle
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base">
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
                className="group relative overflow-hidden rounded-3xl border border-slate-200/75 bg-white shadow-[0_20px_45px_-35px_rgba(15,23,42,0.45)]"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/5 to-transparent" />

                  <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-white/90 text-slate-900 shadow-md backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                    {category.count} products
                  </p>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Shop modern picks tailored for this category.
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}