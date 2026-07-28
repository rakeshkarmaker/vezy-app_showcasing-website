"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, DollarSign, MapPin, Award, CheckCircle, Star } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ScreenDevotion } from "@/components/phone-screens";

const pillars = [
  {
    icon: ShieldCheck,
    label: "Vetted Professionals",
    color: "#F15A24",
    bg: "#FFF2ED",
    desc: "100% background-checked, licensed, and top-rated local experts.",
  },
  {
    icon: DollarSign,
    label: "Upfront Pricing",
    color: "#0066FF",
    bg: "#EBF3FF",
    desc: "Clear transparent rates starting from $20 with no hidden surprises.",
  },
  {
    icon: MapPin,
    label: "Real-Time Tracking",
    color: "#10B981",
    bg: "#ECFDF5",
    desc: "Live technician GPS tracking and arrival notifications directly in-app.",
  },
  {
    icon: Award,
    label: "Vezy Guarantee",
    color: "#FFB800",
    bg: "#FFFBEB",
    textColor: "#0F172A",
    desc: "100% satisfaction guaranteed or we make it right at no extra cost.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function MissionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="section-pad px-6 bg-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* ── Left: Phone Mockup ── */}
          <ScrollReveal y={30} delay={0}>
            <div className="relative flex justify-center md:justify-start">
              {/* Decorative background glow */}
              <motion.div
                animate={shouldReduceMotion ? {} : { scale: [1, 1.04, 1], rotate: [0, 3, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 m-auto w-80 h-80 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(241,90,36,0.15) 0%, transparent 70%)" }}
              />

              {/* Phone */}
              <div
                data-cursor="INTERACT APP"
                className="relative phone-shadow rounded-[2.5rem] overflow-hidden z-10 cursor-pointer"
                style={{
                  width: 250,
                  height: 500,
                  background: "#0F172A",
                  border: "5px solid #1E293B",
                }}
              >
                <div className="w-full h-full">
                  <ScreenDevotion />
                </div>
              </div>

              {/* Floating review card */}
              <motion.div
                data-cursor="TOP PRO"
                data-cursor-color="orange"
                initial={{ opacity: 0, x: 30, y: -20 }}
                animate={{ opacity: 1, x: 0, y: -20 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 300, damping: 22 }}
                className="absolute -right-4 top-1/4 bg-white rounded-2xl shadow-xl p-3.5 flex items-center gap-3 z-20 border border-slate-100 max-w-[200px] cursor-pointer"
              >
                <div className="size-9 rounded-full bg-[#FFF2ED] flex items-center justify-center shrink-0">
                  <Star className="size-5 text-[#F15A24] fill-[#F15A24]" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-900 leading-tight">Omar Khalid</div>
                  <div className="text-[9px] text-slate-500">★ 4.8 (120 Reviews)</div>
                  <div className="text-[8px] text-[#0066FF] font-bold mt-0.5">House Cleaning • $20</div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* ── Right: Content ── */}
          <div className="space-y-8">
            <ScrollReveal y={24} delay={0.05}>
              <span className="text-eyebrow text-[#F15A24] font-bold">✦ The Vezy Standard</span>
              <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-slate-900 mt-3">
                Why Homeowners &amp; Renters Love Vezy
              </h2>
              <p className="text-slate-600 leading-relaxed mt-4 max-w-md">
                We take the hassle out of home maintenance. Book top-rated local experts for house cleaning, electrical, plumbing, and repairs with complete peace of mind.
              </p>
            </ScrollReveal>

            {/* Pillar cards grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 gap-3.5"
            >
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                const cursorColor = pillar.color === "#F15A24" ? "orange" : pillar.color === "#0066FF" ? "blue" : pillar.color === "#10B981" ? "emerald" : "gold";
                return (
                  <motion.div
                    key={pillar.label}
                    data-cursor={pillar.label.toUpperCase()}
                    data-cursor-color={cursorColor}
                    variants={cardVariants}
                    whileHover={{ y: -5, boxShadow: "0 14px 36px rgba(15,23,42,0.08)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="rounded-2xl p-4 cursor-pointer border border-slate-100 shadow-sm"
                    style={{ backgroundColor: pillar.bg }}
                  >
                    <div
                      className="size-9 rounded-xl flex items-center justify-center mb-3 shadow-xs"
                      style={{ backgroundColor: pillar.color }}
                    >
                      <Icon
                        className="size-4.5"
                        style={{ color: pillar.textColor ?? "white" }}
                      />
                    </div>
                    <p className="font-bold text-sm text-slate-900 mb-1">{pillar.label}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{pillar.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            <ScrollReveal y={16} delay={0.2}>
              <motion.a
                href="#download"
                data-cursor="FIND PROS"
                data-cursor-color="orange"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="inline-flex items-center gap-2 pill-orange px-6 py-3.5 text-sm font-bold shadow-md btn-magnetic shimmer-btn"
              >
                Find Services Near You
              </motion.a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
