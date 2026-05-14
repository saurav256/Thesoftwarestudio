"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-6 pt-24">
      <div className="max-w-5xl mx-auto text-center">

        {/* Colorful dot badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-2 mb-8"
        >
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#4285F4" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#EA4335" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FBBC05" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#34A853" }} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6"
        >
          Build something
          <span className="block" style={{ color: "#4285F4" }}>people love.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 font-light"
        >
          TheSoftwareStudio offers design, development, content writing, and college project services — everything your brand needs to grow.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/contact" className="flex items-center gap-2 text-white font-medium px-8 py-3.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg" style={{ backgroundColor: "#4285F4" }}>
            Get a Free Quote <ArrowRight size={16} />
          </Link>
          <Link href="/portfolio" className="flex items-center gap-2 text-gray-700 font-medium px-8 py-3.5 rounded-full border border-gray-300 hover:border-blue-400 hover:text-blue-600 transition-all duration-200">
            View Our Work
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-12 mt-20 pt-10 border-t border-gray-100"
        >
          {[
            { number: "50+", label: "Projects Delivered", color: "#4285F4" },
            { number: "30+", label: "Happy Clients", color: "#34A853" },
            { number: "5★", label: "Average Rating", color: "#FBBC05" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold" style={{ color: stat.color }}>{stat.number}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}