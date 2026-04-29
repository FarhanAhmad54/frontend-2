"use client";

import { motion } from "framer-motion";
import {
  Truck,
  Shield,
  RotateCcw,
  Headset,
} from "lucide-react";

const badges = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $50",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% protected",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    description: "Dedicated help center",
  },
];

export default function TrustBadges() {
  return (
    <section className="py-12 sm:py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4"
            >
              <div className="w-14 h-14 bg-fmart-gray rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-fmart-orange/10 transition-colors">
                <badge.icon className="w-6 h-6 text-fmart-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-fmart-dark text-sm sm:text-base">
                  {badge.title}
                </h3>
                <p className="text-xs sm:text-sm text-fmart-muted mt-0.5">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
