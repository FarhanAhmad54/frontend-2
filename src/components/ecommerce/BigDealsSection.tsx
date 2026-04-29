"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock3, Sparkles, Zap } from "lucide-react";

export default function BigDealsSection() {
  return (
    <section id="deals" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2rem] border border-brand-700/30 gradient-hero p-7 text-white shadow-elevated sm:p-10 lg:p-12 dark:border-border"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 top-10 h-44 w-44 rounded-full bg-brand-400/25 blur-3xl" />
            <div className="absolute -right-12 bottom-2 h-40 w-40 rounded-full bg-accent-400/25 blur-3xl" />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-400/30 bg-accent-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-200">
                <Zap className="h-3.5 w-3.5 text-accent-300" />
                Exclusive Drop Week
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Limited offers up to{" "}
                <span className="text-accent-400">50% off</span> on premium
                picks.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Fresh deals launch every hour with curated bundles, priority
                shipping, and member-only coupon layers.
              </p>

              <Link
                href="/shop"
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-500 px-6 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-glow"
              >
                Shop Deal Picks
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  title: "Flash Unlock",
                  subtitle: "Extra 10% in next 02:14:39",
                  icon: Clock3,
                },
                {
                  title: "Bundle Bonus",
                  subtitle: "Buy 2 and unlock free shipping + gift",
                  icon: Sparkles,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur transition-all duration-300 hover:bg-white/15"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-accent-500/20 text-accent-300">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}