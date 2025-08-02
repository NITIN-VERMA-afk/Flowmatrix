"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "E-Commerce Founder",
    feedback:
      "FlowMetrics transformed the way we track our store's performance. The AI insights alone paid for the subscription in the first month.",
    image: "/pic2.jpg", 
  },
  {
    name: "Michael Lee",
    role: "Marketing Manager",
    feedback:
      "We’ve consolidated all our analytics into one beautiful dashboard. No more switching between tools.",
    image: "/pic1.jpg", 
  },
  {
    name: "Priya Sharma",
    role: "Startup CEO",
    feedback:
      "The custom reports feature saved me hours every week. Highly recommend FlowMetrics to any growing business.",
    image: "/pic3.jpg", 
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          What Our Clients Say&nbsp;<span className="text-indigo-600">&amp;</span>&nbsp;Love About Us
        </motion.h2>
        
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
        >
          We take pride in delivering results that make our clients happy.
        </motion.p>

        {/* Testimonials Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center border border-gray-200"
            >
              {/* Image */}
              <Image
                src={testimonial.image}
                alt={testimonial.name}
                width={80}
                height={80}
                className="rounded-full object-cover"
              />

              {/* Name & Role */}
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {testimonial.name}
              </h3>
              <p className="text-sm text-gray-500">{testimonial.role}</p>

              {/* Feedback */}
              <p className="mt-4 text-gray-600 text-sm">{testimonial.feedback}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
