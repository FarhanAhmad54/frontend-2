"use client";

import { motion } from "framer-motion";
import { Award, Users, Package, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Package,
    value: "10K+",
    label: "Products Available",
    description: "Wide range of categories",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Happy Customers",
    description: "Trusted by thousands",
  },
  {
    icon: Award,
    value: "10+",
    label: "Years of Trust",
    description: "Serving since 2014",
  },
  {
    icon: TrendingUp,
    value: "99%",
    label: "Satisfaction Rate",
    description: "Customer-first approach",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-fmart-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-fmart-blue/10 text-fmart-blue rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-semibold">About F MART</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-fmart-dark leading-tight">
              Smart Choice,{" "}
              <span className="text-fmart-orange">Better Life</span>
            </h2>
            <p className="mt-6 text-fmart-muted text-lg leading-relaxed">
              At F MART, we believe everyone deserves access to quality products
              at fair prices. Since 2014, we&apos;ve been on a mission to make
              online shopping simple, affordable, and enjoyable.
            </p>
            <p className="mt-4 text-fmart-muted leading-relaxed">
              Our carefully curated selection spans electronics, fashion, home
              essentials, beauty products, and more. Every item is vetted for
              quality and value, so you can shop with confidence.
            </p>

            <div className="mt-8">
              <button
                onClick={() =>
                  document
                    .getElementById("shop")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 bg-fmart-orange hover:bg-fmart-orange-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-fmart-orange/25"
              >
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-fmart-gray rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-7 h-7 text-fmart-blue" />
                </div>
                <div className="text-3xl font-bold text-fmart-dark">
                  {stat.value}
                </div>
                <div className="font-semibold text-fmart-dark text-sm mt-1">
                  {stat.label}
                </div>
                <p className="text-xs text-fmart-muted mt-1">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
