"use client";

import Link from "next/link";

export default function Footer() {
  const navLinks = [
    { name: "Hero", href: "#hero" },
    { name: "Features", href: "#features" },
    { name: "Showcase", href: "#showcase" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#cta" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <Link href="#hero" className="text-xl font-bold text-white">
          FlowMetrics&nbsp;&amp;&nbsp;Co.
        </Link>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} FlowMetrics. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
