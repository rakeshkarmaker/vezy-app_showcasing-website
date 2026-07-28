"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, CheckCircle, Clock } from "lucide-react";
import { ScreenCommunity, VezyLogo } from "@/components/phone-screens";

const floatingPills = [
  { text: "Aircon Serviced • $35", color: "#F15A24", bg: "#FFF2ED", x: "-16%", y: "16%", delay: 0 },
  { text: "★ 4.9 Verified Cleaner", color: "#0066FF", bg: "#EBF3FF", x: "78%", y: "14%", delay: 0.15 },
  { text: "25% OFF Promo Code", color: "#0F172A", bg: "#F8FAFC", x: "-18%", y: "62%", delay: 0.3 },
  { text: "Instant Booking Confirmed", color: "#10B981", bg: "#ECFDF5", x: "74%", y: "58%", delay: 0.45 },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-dvh flex flex-col justify-center overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 px-6 gradient-vezy-hero"
    >
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.08, 1], rotate: [0, 6, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-40 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(241,90,36,0.18) 0%, transparent 70%)" }}
        />
        <motion.div
          animate={shouldReduceMotion ? {} : { scale: [1, 1.12, 1], rotate: [0, -6, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 -right-24 w-96 h-96 rounded-full opacity-35 pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(0,102,255,0.15) 0%, transparent 65%)" }}
        />

        {/* Dot grid */}
        <div className="absolute inset-0 dot-grid opacity-[0.04]" />
      </div>

      <div className="relative max-w-7xl w-full mx-auto z-10">
        <motion.div
          style={shouldReduceMotion ? {} : { opacity: contentOpacity, y: contentY }}
          className="grid md:grid-cols-2 gap-12 md:gap-8 items-center"
        >
          {/* ── Left Content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-7"
          >
            {/* Eyebrow */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#F15A24] text-xs font-bold tracking-wide">
              <span className="size-2 rounded-full bg-[#F15A24] animate-ping" />
              <span>On-Demand Home Services Platform</span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants}>
              <h1 className="heading-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl text-slate-900 leading-[1.08]">
                Your Home, Handled.
                <br />
                <span className="text-[#F15A24]">Tap. Book. Relax.</span>
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-md"
            >
              Book background-checked local experts for house cleaning, electrical work, plumbing, aircon servicing &amp; handyman repairs in under 60 seconds.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.a
                href="#download"
                data-cursor="BOOK NOW"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="pill-orange px-7 py-3.5 text-sm font-bold shadow-lg btn-magnetic shimmer-btn flex items-center gap-2"
              >
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#platform"
                data-cursor="EXPLORE"
                whileHover={{ scale: 1.04, backgroundColor: "rgba(15,23,42,0.04)" }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-slate-200 text-sm font-bold text-slate-800 btn-magnetic"
              >
                Why Choose Vezy
              </motion.a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-600 font-semibold"
            >
              <div data-cursor="VERIFIED" className="flex items-center gap-1.5 cursor-pointer">
                <ShieldCheck className="size-4 text-[#0066FF]" />
                <span>Vetted Pros</span>
              </div>
              <div data-cursor="UPFRONT" className="flex items-center gap-1.5 cursor-pointer">
                <CheckCircle className="size-4 text-[#F15A24]" />
                <span>Upfront Pricing</span>
              </div>
              <div data-cursor="TOP RATED" className="flex items-center gap-1.5 cursor-pointer">
                <Star className="size-4 text-amber-500 fill-amber-500" />
                <span>4.9/5 Rating (120k+ Reviews)</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Interactive Phone Preview ── */}
          <motion.div
            style={shouldReduceMotion ? {} : { y: phoneY }}
            initial={{ opacity: 0, x: 40, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] as const }}
            className="flex justify-center md:justify-end relative pt-6 md:pt-0"
          >
            <div className="relative">
              {/* Floating Pill Badges */}
              {floatingPills.map((pill, idx) => (
                <motion.div
                  key={idx}
                  data-cursor="SPECIAL OFFER"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.5 + pill.delay,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  style={{
                    position: "absolute",
                    left: pill.x,
                    top: pill.y,
                    zIndex: 30,
                  }}
                  className="hidden sm:block shadow-xl rounded-full px-3.5 py-2 border border-white text-xs font-bold tracking-tight whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: pill.bg,
                    color: pill.color,
                  }}
                >
                  {pill.text}
                </motion.div>
              ))}

              {/* Phone Frame Wrapper */}
              <div
                data-cursor="PREVIEW APP"
                className="relative phone-shadow rounded-[3rem] overflow-hidden transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
                style={{
                  width: 275,
                  height: 550,
                  background: "#0F172A",
                  border: "6px solid #1E293B",
                }}
              >
                {/* Dynamic Screen Component */}
                <div className="w-full h-full">
                  <ScreenCommunity />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
