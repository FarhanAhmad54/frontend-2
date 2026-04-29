"use client";

import { motion } from "framer-motion";
import {
  Headphones,
  Shirt,
  Home,
  Sparkles,
  Dumbbell,
  Gamepad2,
} from "lucide-react";
import { categories } from "@/lib/data";
import Image from "next/image";

const iconMap: Record<string, React.ElementType> = {
  headphones: Headphones,
  shirt: Shirt,
  home: Home,
  sparkles: Sparkles,
  dumbbell: Dumbbell,
  "gamepad-2": Gamepad2,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function CategorySection() {
  return (
    <section id="categories" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-fmart-dark">
            Shop by Category
          </h2>
          <div className="w-16 h-1 bg-fmart-orange mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-fmart-muted text-lg max-w-2xl mx-auto">
            Browse through our wide range of categories and find exactly what
            you need
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6"
        >
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Sparkles;
            return (
              <motion.div
                key={category.name}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group cursor-pointer"
              >
                <div className="bg-fmart-gray rounded-2xl p-6 text-center transition-all duration-300 hover:bg-fmart-orange hover:shadow-xl hover:shadow-fmart-orange/20">
                  <div className="relative w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-white shadow-sm group-hover:shadow-md transition-shadow">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover p-2 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-white flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <Icon className="w-6 h-6 text-fmart-blue group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-fmart-dark group-hover:text-white transition-colors text-sm sm:text-base">
                    {category.name}
                  </h3>
                  <p className="text-xs text-fmart-muted group-hover:text-white/70 mt-1 transition-colors">
                    {category.count} Products
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
