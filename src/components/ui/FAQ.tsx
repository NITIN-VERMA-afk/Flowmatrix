"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is FlowMetrics?",
    answer:
      "FlowMetrics is a SaaS analytics tool that unifies your business data into one dashboard, with AI insights to help you grow.",
  },
  {
    question: "Can I try FlowMetrics for free?",
    answer:
      "Yes! We offer a free plan with basic features so you can explore the platform before upgrading.",
  },
  {
    question: "Do you support integrations?",
    answer:
      "Absolutely. We connect with 20+ popular tools like Google Analytics, Shopify, and Stripe.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no hidden fees.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          Frequently Asked&nbsp;<span className="text-indigo-600">&amp;</span>&nbsp;Questions
        </motion.h2>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-600"
        >
          Got questions? We’ve got answers.
        </motion.p>

        {/* Accordion */}
        <div className="mt-10 text-left">
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-gray-900">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
