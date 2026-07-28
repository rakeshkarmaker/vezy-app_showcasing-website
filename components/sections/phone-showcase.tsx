"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck, Clock, Star } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

// Brand logos / media feature marquee
const brands = [
  "TechCrunch", "Forbes", "Business Insider", "Wired", "Product Hunt",
  "Bloomberg", "TechCrunch", "Forbes", "Business Insider", "Wired",
  "Product Hunt", "Bloomberg"
];

export function PhoneShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="platform"
      className="section-pad px-6 overflow-hidden bg-[#F8FAFC]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: Content ── */}
          <div className="space-y-8">
            <ScrollReveal y={24} delay={0}>
              <span className="text-eyebrow text-[#F15A24] font-bold">✦ The Vezy Experience</span>
              <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-3">
                Effortless Home Maintenance at Your Fingertips!
              </h2>
            </ScrollReveal>

            <ScrollReveal y={16} delay={0.1}>
              <p className="text-slate-600 leading-relaxed max-w-md text-base">
                Find top-rated professionals for servicing, cleaning, electrical work, plumbing, aircon repairs and handyman jobs — all in one app. Tap. Book. Relax.
              </p>
            </ScrollReveal>

            <ScrollReveal y={16} delay={0.15}>
              <div className="space-y-3 pt-1">
                {[
                  "100% Vetted & Background-Checked Technicians",
                  "Upfront Transparent Pricing with No Hidden Fees",
                  "Real-Time Technician GPS Location Tracking",
                  "Vezy 100% Satisfaction Guarantee"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="size-4.5 text-[#F15A24] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal y={16} delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-2">
                <motion.a
                  href="#download"
                  data-cursor="DOWNLOAD"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="pill-orange px-6 py-3.5 text-sm shadow-md btn-magnetic shimmer-btn flex items-center gap-2"
                >
                  Download Vezy App
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#features"
                  data-cursor="EXPLORE"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(15,23,42,0.06)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-200 text-sm font-semibold text-slate-800 btn-magnetic"
                >
                  Browse Services
                </motion.a>
              </div>
            </ScrollReveal>
          </div>

          {/* ── Right: Stats Cards ── */}
          <ScrollReveal y={30} delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "50K+", label: "Services Completed", bg: "#F15A24", textColor: "#FFFFFF", icon: ShieldCheck, cursor: "COMPLETED" },
                { value: "99.4%", label: "On-Time Arrival", bg: "#0F172A", textColor: "#FFFFFF", icon: Clock, cursor: "ON-TIME" },
                { value: "4.9★", label: "Customer Rating", bg: "#0066FF", textColor: "#FFFFFF", icon: Star, cursor: "RATINGS" },
                { value: "25% OFF", label: "First Booking Promo", bg: "#FFB800", textColor: "#0F172A", icon: CheckCircle2, cursor: "CLAIM PROMO" },
              ].map((stat, i) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={i}
                    data-cursor={stat.cursor}
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ delay: i * 0.08, duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] as const }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="rounded-2xl p-6 flex flex-col justify-between min-h-[140px] shadow-lg transition-transform cursor-pointer"
                    style={{ backgroundColor: stat.bg }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="text-3xl font-display font-extrabold leading-none"
                        style={{ color: stat.textColor }}
                      >
                        {stat.value}
                      </span>
                      <IconComponent className="size-5 opacity-80" style={{ color: stat.textColor }} />
                    </div>
                    <span
                      className="text-xs font-bold opacity-90 mt-4 leading-tight"
                      style={{ color: stat.textColor }}
                    >
                      {stat.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* ── Logo Marquee ── */}
      <div className="mt-16 border-t border-slate-200 pt-10">
        <p className="text-center text-[11px] text-slate-400 font-bold tracking-widest uppercase mb-6">
          Trusted & Featured In Top Publications
        </p>
        <div className="overflow-hidden mask-fade-sides">
          <div className={shouldReduceMotion ? "flex gap-12 justify-center flex-wrap" : "marquee-track gap-16"}>
            {brands.map((brand, i) => (
              <span
                key={i}
                data-cursor="PRESS"
                className="text-xs font-extrabold text-slate-400/60 whitespace-nowrap tracking-wide uppercase hover:text-[#F15A24] transition-colors duration-200 cursor-pointer"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
