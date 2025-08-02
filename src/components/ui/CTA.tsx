"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="py-20 bg-indigo-600 text-white text-center">
      <div className="container mx-auto px-6">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          Ready to Grow Your&nbsp;<span className="text-yellow-300">&amp;</span>&nbsp;Business?
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-indigo-100 max-w-2xl mx-auto"
        >
          Join thousands of businesses using FlowMetrics to boost their growth with real-time analytics.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="#pricing">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100">
              Get Started
            </Button>
          </Link>
          <Link href="#features">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-black hover:bg-indigo-500"
            >
              Learn More
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
