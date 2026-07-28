"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Zap, Droplets, Wind, Wrench, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

const serviceCategories = [
  { icon: Sparkles, label: "Deep House Cleaning", price: "Starts $20/hr", color: "#F15A24" },
  { icon: Zap, label: "Electrical & Lighting", price: "Starts $25/hr", color: "#FFB800" },
  { icon: Droplets, label: "Plumbing & Leak Repair", price: "Starts $30/hr", color: "#0066FF" },
  { icon: Wind, label: "Aircon Servicing", price: "Starts $35/unit", color: "#10B981" },
  { icon: Layers, label: "Upholstery & Carpet", price: "Starts $25/set", color: "#8B5CF6" },
  { icon: Wrench, label: "Handyman & Repairs", price: "Starts $22/hr", color: "#0066FF" },
];

export function FeaturesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="section-pad px-6 relative overflow-hidden bg-[#0F172A] text-white"
    >
      {/* Decorative background blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="dot-grid-light absolute inset-0 opacity-5" />
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #F15A24 0%, transparent 70%)" }}
        />
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.07, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #0066FF 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: Service Categories Grid ── */}
          <ScrollReveal y={30} delay={0}>
            <div className="grid grid-cols-2 gap-3.5">
              {serviceCategories.map((cat, idx) => {
                const IconComp = cat.icon;
                return (
                  <motion.div
                    key={cat.label}
                    data-cursor={cat.label.toUpperCase()}
                    data-cursor-color={cat.color === "#F15A24" ? "orange" : cat.color === "#FFB800" ? "gold" : cat.color === "#0066FF" ? "blue" : cat.color === "#10B981" ? "emerald" : "orange"}
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 flex flex-col justify-between min-h-[120px] shadow-lg backdrop-blur-sm cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="size-9 rounded-xl flex items-center justify-center shadow-xs"
                        style={{ backgroundColor: `${cat.color}20`, color: cat.color }}
                      >
                        <IconComp className="size-4.5" />
                      </div>
                      <span className="text-[10px] font-bold text-white/60 bg-slate-900/60 px-2 py-0.5 rounded-full border border-slate-700">
                        {cat.price}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{cat.label}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Instant booking available</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* ── Right: Copy & Value Proposition ── */}
          <div className="space-y-7">
            <ScrollReveal y={24} delay={0.05}>
              <span className="text-eyebrow text-[#F15A24] font-bold block mb-3">✦ Full Service Catalog</span>
              <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
                All Your Home Care Needs in One Place
              </h2>
            </ScrollReveal>

            <ScrollReveal y={16} delay={0.1}>
              <p className="text-slate-300 leading-relaxed max-w-md text-sm">
                From emergency pipe leaks to routine deep cleaning, Vezy connects you with licensed, background-checked local professionals in minutes.
              </p>
            </ScrollReveal>

            {/* Benefit checklist */}
            <ScrollReveal y={16} delay={0.15}>
              <div className="space-y-3">
                {[
                  "No upfront deposit required",
                  "Fixed upfront prices with digital invoice",
                  "Instant technician replacement guarantee",
                  "Support 7 days a week from 7 AM to 10 PM"
                ].map((item, idx) => (
                  <div key={idx} data-cursor="BENEFIT" className="flex items-center gap-3 cursor-pointer">
                    <div className="size-5 rounded-full bg-[#F15A24]/20 text-[#F15A24] flex items-center justify-center">
                      <CheckCircle2 className="size-3.5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal y={16} delay={0.2}>
              <motion.a
                href="#download"
                data-cursor="BOOK PRO"
                data-cursor-color="orange"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="pill-orange px-7 py-3.5 text-sm font-bold shadow-lg inline-flex items-center gap-2 btn-magnetic shimmer-btn"
              >
                <span>Book a Professional</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
