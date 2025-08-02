"use client";

import { motion } from "framer-motion";
import { BarChart3, Brain, Download, Link2 } from "lucide-react";

const features = [
  {
    icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
    title: "Unified Dashboard",
    description: "Track sales, leads, and customer activity in one place.",
  },
  {
    icon: <Brain className="w-8 h-8 text-indigo-600" />,
    title: "AI Insights",
    description: "Get automated recommendations to boost your marketing ROI.",
  },
  {
    icon: <Download className="w-8 h-8 text-indigo-600" />,
    title: "Custom Reports",
    description: "Export detailed reports for revenue, expenses, and growth trends.",
  },
  {
    icon: <Link2 className="w-8 h-8 text-indigo-600" />,
    title: "Seamless Integrations",
    description: "Connect with 20+ platforms like Google Analytics, Shopify, and Stripe.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          Powerful Features to Grow Your&nbsp;<span className="text-indigo-600">&amp;</span>&nbsp;Manage Your Business
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
        >
          FlowMetrics gives you the tools you need to analyze, optimize, and expand your business with ease.
        </motion.p>

        {/* Features Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex justify-center">{feature.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-gray-600 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
