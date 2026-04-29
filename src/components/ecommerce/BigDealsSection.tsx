"use client";

import { motion } from "framer-motion";
import { ArrowRight, Gift, Clock, Zap } from "lucide-react";

export default function BigDealsSection() {
  return (
    <section id="deals" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Deal Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-fmart-blue to-fmart-blue-light rounded-3xl overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-fmart-orange/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-fmart-orange/40 rounded-full animate-pulse" />
            <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white/30 rounded-full animate-pulse delay-500" />
          </div>

          <div className="relative grid lg:grid-cols-2 gap-8 items-center p-8 sm:p-12 lg:p-16">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-fmart-orange/20 border border-fmart-orange/30 rounded-full px-4 py-2 mb-6"
              >
                <Zap className="w-4 h-4 text-fmart-orange" />
                <span className="text-fmart-orange text-sm font-semibold">
                  Limited Time Offer
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                Up to{" "}
                <span className="text-fmart-orange">50% OFF</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-4 text-white/70 text-lg max-w-md"
              >
                Don&apos;t miss our biggest sale of the season. Premium products
                at unbeatable prices.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-8"
              >
                <button
                  onClick={() =>
                    document
                      .getElementById("shop")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="group inline-flex items-center gap-2 bg-fmart-orange hover:bg-fmart-orange-light text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-fmart-orange/25"
                >
                  Shop Now
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            </div>

            {/* Right - Floating Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="hidden lg:flex justify-center items-center relative"
            >
              <div className="relative w-80 h-80">
                {/* Central gift icon */}
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-fmart-orange rounded-3xl flex items-center justify-center shadow-2xl shadow-fmart-orange/30"
                >
                  <Gift className="w-12 h-12 text-white" />
                </motion.div>

                {/* Floating discount cards */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 left-0 bg-white rounded-2xl p-4 shadow-xl"
                >
                  <div className="text-3xl font-bold text-fmart-orange">50%</div>
                  <div className="text-xs text-fmart-muted">Electronics</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  className="absolute top-0 right-0 bg-white rounded-2xl p-4 shadow-xl"
                >
                  <div className="text-3xl font-bold text-fmart-blue">40%</div>
                  <div className="text-xs text-fmart-muted">Fashion</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.5,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="absolute bottom-0 left-4 bg-white rounded-2xl p-4 shadow-xl"
                >
                  <div className="text-3xl font-bold text-green-600">30%</div>
                  <div className="text-xs text-fmart-muted">Beauty</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -14, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3.8,
                    ease: "easeInOut",
                    delay: 0.7,
                  }}
                  className="absolute bottom-0 right-4 bg-white rounded-2xl p-4 shadow-xl"
                >
                  <div className="text-3xl font-bold text-purple-600">25%</div>
                  <div className="text-xs text-fmart-muted">Home</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Deal Features */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          {[
            {
              icon: Clock,
              title: "Flash Sales",
              desc: "New deals every hour. Hurry up!",
              color: "bg-fmart-orange",
            },
            {
              icon: Gift,
              title: "Free Gifts",
              desc: "Get free gifts on orders above $100",
              color: "bg-fmart-blue",
            },
            {
              icon: Zap,
              title: "Express Delivery",
              desc: "Get your order delivered in 24 hours",
              color: "bg-green-500",
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div
                className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center shrink-0`}
              >
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-fmart-dark">
                  {feature.title}
                </h3>
                <p className="text-sm text-fmart-muted mt-1">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
