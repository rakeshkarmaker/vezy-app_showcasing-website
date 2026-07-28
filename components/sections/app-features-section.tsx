"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Calendar, DollarSign, Navigation, ArrowRight, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

const features = [
  {
    id: 1,
    title: "Instant One-Tap Booking",
    desc: "Choose your required service category, pick your preferred time slot, and confirm in under 60 seconds.",
    icon: Calendar,
    accentColor: "#F15A24",
    accentText: "#FFFFFF",
    bgCard: "#FFFFFF",
    visual: (
      <div className="h-32 rounded-xl overflow-hidden relative bg-orange-50 p-3 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-700">
          <span>Select Date &amp; Time</span>
          <span className="text-[#F15A24]">Today, 2:00 PM</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM"].map((t, i) => (
            <div
              key={i}
              className={`rounded-lg py-1.5 text-center text-[9px] font-bold ${
                i === 2 ? "bg-[#F15A24] text-white shadow-sm" : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {t}
            </div>
          ))}
        </div>
        <div className="bg-[#F15A24] text-white text-[10px] font-bold py-1.5 rounded-lg text-center shadow-xs">
          Confirm Schedule
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "Transparent Upfront Rates",
    desc: "No hidden charges or surprise invoices. See fixed pricing starting at $20 before confirming your appointment.",
    icon: DollarSign,
    accentColor: "#0066FF",
    accentText: "#FFFFFF",
    bgCard: "#FFFFFF",
    visual: (
      <div className="h-32 rounded-xl overflow-hidden relative bg-blue-50 p-3 flex flex-col justify-between">
        <div className="flex justify-between items-center text-[10px] font-bold text-slate-800">
          <span>House Cleaning Base Rate</span>
          <span className="text-[#0066FF] text-sm">$20.00</span>
        </div>
        <div className="space-y-1 text-[9px] text-slate-500">
          <div className="flex justify-between">
            <span>2-Hour Standard Service</span>
            <span>$20.00</span>
          </div>
          <div className="flex justify-between">
            <span>Eco Cleaning Supplies</span>
            <span className="text-emerald-600 font-bold">INCLUDED</span>
          </div>
        </div>
        <div className="bg-[#0066FF] text-white text-[10px] font-bold py-1.5 rounded-lg text-center shadow-xs">
          Guaranteed Price
        </div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Live GPS Technician Tracking",
    desc: "Track your technician's exact route live on the interactive map so you know precisely when they'll arrive.",
    icon: Navigation,
    accentColor: "#10B981",
    accentText: "#FFFFFF",
    bgCard: "#FFFFFF",
    visual: (
      <div className="h-32 rounded-xl overflow-hidden relative bg-emerald-50 p-3 flex flex-col justify-between">
        <div className="flex items-center gap-2">
          <div className="size-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] font-bold text-slate-800">Technician En Route (3 mins away)</span>
        </div>
        <div className="bg-white rounded-lg p-2 border border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-full bg-[#F15A24] text-white font-bold text-[9px] flex items-center justify-center">
              OK
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-900">Omar Khalid</div>
              <div className="text-[8px] text-slate-500">★ 4.8 Master Cleaner</div>
            </div>
          </div>
          <span className="text-[9px] font-bold text-[#0066FF] bg-blue-50 px-2 py-1 rounded-full">
            Track Live
          </span>
        </div>
      </div>
    ),
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  }),
};

export function AppFeaturesSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="section-pad px-6 relative overflow-hidden bg-[#0066FF]"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="dot-grid-light absolute inset-0 opacity-20" />
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(241,90,36,0.35) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <ScrollReveal y={24} delay={0}>
          <div className="text-center mb-14">
            <span className="text-eyebrow text-white/70 mb-3 block font-bold">✦ Why Vezy</span>
            <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
              Get more done with Vezy.
              <br />
              <span className="text-[#FFB800]">Explore our best app features</span>
            </h2>
            <p className="text-white/80 max-w-md mx-auto leading-relaxed text-sm">
              Everything you need for seamless, stress-free home repair &amp; maintenance — right from your mobile phone.
            </p>
          </div>
        </ScrollReveal>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            const cursorLabel = i === 0 ? "INSTANT BOOK" : i === 1 ? "UPFRONT RATES" : "GPS TRACKING";
            const cursorColor = i === 0 ? "orange" : i === 1 ? "blue" : "emerald";
            return (
              <motion.div
                key={feature.id}
                custom={i}
                data-cursor={cursorLabel}
                data-cursor-color={cursorColor}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                whileHover={{ y: shouldReduceMotion ? 0 : -6, transition: { type: "spring", stiffness: 400, damping: 22 } }}
                className="rounded-2xl p-5 flex flex-col gap-4 shadow-xl border border-white/20 cursor-pointer"
                style={{ backgroundColor: feature.bgCard }}
              >
                {/* Visual preview */}
                {feature.visual}

                {/* Icon + label */}
                <div className="flex items-center gap-3">
                  <div
                    className="size-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                    style={{ backgroundColor: feature.accentColor }}
                  >
                    <Icon className="size-4.5" style={{ color: feature.accentText }} />
                  </div>
                  <h3 className="heading-card text-base text-slate-900">{feature.title}</h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed flex-1">
                  {feature.desc}
                </p>

                <a
                  href="#download"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F15A24] hover:text-[#D9440F] transition-colors"
                >
                  Learn More
                  <ArrowRight className="size-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <ScrollReveal y={16} delay={0.2}>
          <div className="text-center mt-12">
            <motion.a
              href="#download"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="pill-orange px-7 py-3.5 text-sm font-bold shadow-xl btn-magnetic shimmer-btn flex items-center gap-2 inline-flex"
            >
              <span>Download the Vezy App</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
