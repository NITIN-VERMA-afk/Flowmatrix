"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "Perfect for individuals & small projects.",
    features: ["1 Dashboard", "Basic Analytics", "Email Support"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "Best for growing businesses.",
    features: [
      "Unlimited Dashboards",
      "AI Insights",
      "Advanced Reports",
      "Priority Support",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large teams & custom needs.",
    features: [
      "All Pro Features",
      "Dedicated Account Manager",
      "Custom Integrations",
      "Onboarding & Training",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          Simple &amp; Transparent Pricing
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
        >
          Choose the plan that fits your needs. No hidden fees, cancel anytime.
        </motion.p>

        {/* Pricing Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className={`rounded-xl border ${
                plan.highlighted
                  ? "border-indigo-600 shadow-lg bg-white"
                  : "border-gray-200 bg-white shadow-sm"
              } p-6 flex flex-col`}
            >
              {/* Plan Name */}
              <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
              <p className="mt-2 text-gray-600 text-sm">{plan.description}</p>

              {/* Price */}
              <div className="mt-4">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center justify-center md:justify-start text-gray-700 text-sm">
                    <Check className="w-4 h-4 text-green-500 mr-2" /> {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <div className="mt-6">
                <Button
                  className={
                    plan.highlighted
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white w-full"
                      : "border-indigo-600 text-indigo-600 hover:bg-indigo-50 w-full"
                  }
                  variant={plan.highlighted ? "default" : "outline"}
                >
                  {plan.highlighted ? "Get Started" : "Contact Sales"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
