"use client";

import { motion } from "framer-motion";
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
          className="relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-[radial-gradient(circle_at_20%_20%,_#0f172a_0%,_#1e293b_48%,_#0f172a_100%)] p-7 text-white shadow-[0_40px_90px_-45px_rgba(15,23,42,0.75)] sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 top-10 h-44 w-44 rounded-full bg-sky-400/25 blur-3xl" />
            <div className="absolute -right-12 bottom-2 h-40 w-40 rounded-full bg-orange-300/25 blur-3xl" />
          </div>

          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-100">
                <Zap className="h-3.5 w-3.5 text-orange-300" />
                Exclusive Drop Week
              </div>

              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Limited offers up to 50% off on premium picks.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Fresh deals launch every hour with curated bundles, priority
                shipping, and member-only coupon layers.
              </p>

              <button
                onClick={() =>
                  document
                    .getElementById("shop")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100"
              >
                Shop Deal Picks
                <ArrowRight className="h-4 w-4" />
              </button>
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
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-white/15 text-orange-300">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{item.title}</p>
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