"use client";

import { motion, useReducedMotion } from "framer-motion";
import { VezyLogo } from "@/components/phone-screens";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Vezy", href: "#platform" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Help & Support", href: "/help-support" },
];

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-white border-t border-slate-200">
      {/* Top orange accent line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 rounded-full bg-[#F15A24]"
      />

      {/* Content */}
      <div className="flex flex-col items-center px-6 sm:px-10 pt-16 md:pt-20 pb-8 relative z-10">
        {/* Vezy Logo */}
        <div data-cursor="VEZY HOME" className="mb-5 cursor-pointer">
          <VezyLogo size="lg" />
        </div>

        {/* Tagline */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-6 text-center leading-relaxed max-w-md text-xs text-slate-500 font-medium"
        >
          The all-in-one platform for top-rated home maintenance, cleaning, plumbing, electrical work, and handyman repairs. Tap. Book. Relax.
        </motion.p>

        {/* Nav links */}
        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8"
          aria-label="Footer navigation"
        >
          {footerLinks.map((link, i) => (
            <span key={link.label} className="flex items-center gap-6">
              <a
                href={link.href}
                data-cursor="NAVIGATE"
                data-cursor-color="orange"
                className="text-xs font-bold text-slate-600 hover:text-[#F15A24] transition-colors duration-200"
              >
                {link.label}
              </a>
              {i < footerLinks.length - 1 && (
                <span aria-hidden="true" className="text-slate-300">·</span>
              )}
            </span>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-xs text-slate-400 font-medium mb-4">
          © {new Date().getFullYear()} Vezy Inc. · All rights reserved
        </p>
      </div>
    </footer>
  );
}
