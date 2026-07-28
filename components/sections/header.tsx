"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Search, Menu, X, ArrowRight } from "lucide-react";
import { VezyLogo } from "@/components/phone-screens";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#platform", label: "Why Vezy" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#download", label: "Download App" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prevRef = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = prevRef.current;
    setScrolled(latest > 60);
    setHidden(latest > prev && latest > 350);
    prevRef.current = latest;
  });

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] as const }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
      >
        <motion.div
          animate={{
            backgroundColor: scrolled
              ? "rgba(255, 255, 255, 0.95)"
              : "rgba(255, 255, 255, 0.85)",
            backdropFilter: scrolled ? "blur(28px)" : "blur(16px)",
            boxShadow: scrolled
              ? "0 12px 40px rgba(15,23,42,0.12), 0 2px 6px rgba(15,23,42,0.06)"
              : "0 4px 24px rgba(15,23,42,0.06)",
          }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="w-full max-w-6xl rounded-full px-5 sm:px-7 h-14 sm:h-[60px] flex items-center justify-between border border-slate-200/80"
        >
          {/* Logo */}
          <a href="/" data-cursor="HOME" className="flex items-center gap-2 group" aria-label="Vezy home">
            <VezyLogo size="sm" />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="NAVIGATE"
                className="relative px-4 py-2 text-xs font-bold text-slate-600 hover:text-[#F15A24] transition-colors duration-200 rounded-full hover:bg-slate-100/80"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right actions */}
          <div className="hidden md:flex items-center gap-2">
            <motion.a
              href="#download"
              data-cursor="GET APP"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="pill-orange px-5 py-2 text-xs font-bold shadow-sm btn-magnetic shimmer-btn flex items-center gap-1.5"
            >
              <span>Get App</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex items-center justify-center size-9 rounded-full bg-slate-100 text-slate-800"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <motion.div
              animate={{ rotate: mobileOpen ? 90 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.div>
          </button>
        </motion.div>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
        animate={
          mobileOpen
            ? { opacity: 1, y: 0, scaleY: 1 }
            : { opacity: 0, y: -10, scaleY: 0.95 }
        }
        transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] as const }}
        className="fixed top-20 left-4 right-4 z-40 origin-top"
        style={{ pointerEvents: mobileOpen ? "auto" : "none" }}
      >
        <div className="glass-panel rounded-2xl p-4 space-y-1 bg-white/95 border border-slate-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#F15A24] hover:bg-slate-100 transition-all"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#download"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center mt-2 bg-[#F15A24] text-white px-4 py-3 rounded-xl text-sm font-bold shadow-md"
          >
            Get App Now
          </a>
        </div>
      </motion.div>
    </>
  );
}
