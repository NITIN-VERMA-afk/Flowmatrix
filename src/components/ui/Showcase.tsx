"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Showcase() {
  return (
    <section id="showcase" className="py-20 bg-white">
      <div className="container mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1 text-center lg:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Showcase Your&nbsp;<span className="text-indigo-600">&amp;</span>&nbsp;Product in Style
          </h2>
          <p className="mt-4 text-gray-600 max-w-lg">
            FlowMetrics offers a sleek, modern dashboard that brings all your key metrics together 
            in one place. View sales, marketing performance, and customer insights — all in real-time.
          </p>
          <p className="mt-2 text-gray-600 max-w-lg">
            Our intuitive interface ensures you can focus on growth, not data wrangling.
          </p>
        </motion.div>

        {/* Image Showcase */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-full max-w-xl shadow-xl rounded-xl overflow-hidden border border-gray-200">
            <Image
              src="/logo.jpg"
              alt="FlowMetrics Dashboard"
              width={800}
              height={500}
              className="object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
