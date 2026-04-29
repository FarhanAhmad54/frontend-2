"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Header from "@/components/ecommerce/Header";
import Footer from "@/components/ecommerce/Footer";
import CartDrawer from "@/components/ecommerce/CartDrawer";
import TrustBadges from "@/components/ecommerce/TrustBadges";

const values = [
  {
    title: "Quality First",
    description: "Every item in our collection is rigorously tested for durability, performance, and design excellence.",
  },
  {
    title: "Transparent Pricing",
    description: "No hidden fees. We work directly with manufacturers to bring you premium products at fair prices.",
  },
  {
    title: "Sustainable Practices",
    description: "We are committed to reducing our carbon footprint through eco-friendly packaging and optimized logistics.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 sm:py-32 gradient-hero text-white">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=1600&h=800&fit=crop"
              alt="F MART Warehouse"
              fill
              className="object-cover opacity-20 mix-blend-luminosity"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 to-transparent" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-3xl"
            >
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
                Redefining the modern retail experience.
              </h1>
              <p className="text-lg leading-8 text-slate-300">
                Since 2014, F MART has been on a mission to simplify shopping. We believe that discovering premium essentials shouldn't be a chore, but a joy.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
                  Curated with purpose. Delivered with care.
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground">
                  <p>
                    What started as a small electronics boutique has grown into a comprehensive lifestyle platform. We realized that our customers didn't just want gadgets; they wanted a trusted source for all their premium daily needs.
                  </p>
                  <p>
                    Today, our global team works tirelessly to source, test, and stock products that meet our strict standards for design, utility, and value. Our advanced logistics network ensures that whether you're ordering a new smartphone or organic skincare, it arrives swiftly and safely.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative aspect-square sm:aspect-video lg:aspect-square overflow-hidden rounded-3xl border border-border bg-card shadow-elevated"
              >
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=800&fit=crop"
                  alt="Quality control process"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="bg-muted py-24 sm:py-32 dark:bg-surface/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
              <h2 className="text-base font-semibold leading-7 text-accent-500 uppercase tracking-widest">Our Principles</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What drives us every day
              </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
              <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                {values.map((value, index) => (
                  <motion.div 
                    key={value.title} 
                    className="flex flex-col rounded-3xl bg-card p-8 border border-border shadow-card hover:shadow-elevated transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <dt className="text-xl font-bold leading-7 text-foreground mb-4">
                      {value.title}
                    </dt>
                    <dd className="flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                      <p className="flex-auto">{value.description}</p>
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <TrustBadges />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
