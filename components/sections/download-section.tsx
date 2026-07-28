"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Apple, Play, QrCode } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

export function DownloadSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="download"
      className="section-pad px-6 relative overflow-hidden bg-[#0F172A]"
    >
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={shouldReduceMotion ? {} : { opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(241,90,36,0.18) 0%, transparent 70%)" }}
        />
        <div className="dot-grid-light absolute inset-0 opacity-10" />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Main heading */}
        <ScrollReveal y={32} delay={0}>
          <div className="text-center mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] as const }}
            >
              <span className="text-eyebrow text-white/50 block mb-4 font-bold">✦ Download Vezy App</span>
              <h2 className="heading-section text-4xl sm:text-5xl lg:text-6xl text-[#F15A24] mb-4">
                Ready for a Hassle-Free Home?
              </h2>
              <p className="text-white/70 max-w-md mx-auto leading-relaxed text-sm">
                Join 50,000+ happy homeowners &amp; renters. Available for free download on iOS and Android. Tap. Book. Relax.
              </p>
            </motion.div>
          </div>
        </ScrollReveal>

        {/* Store badges */}
        <ScrollReveal y={24} delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            {/* App Store */}
            <motion.a
              href="#"
              data-cursor="APP STORE"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="flex items-center gap-3 bg-white rounded-xl px-5 py-3.5 shadow-xl hover:shadow-2xl transition-shadow btn-magnetic shimmer-btn"
              aria-label="Download on the App Store"
            >
              <Apple className="w-6 h-6 text-slate-900 flex-shrink-0" />
              <div className="text-left">
                <div className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold">Download on the</div>
                <div className="text-sm font-bold text-slate-900 leading-tight">App Store</div>
              </div>
            </motion.a>

            {/* Google Play */}
            <motion.a
              href="#"
              data-cursor="PLAY STORE"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="flex items-center gap-3 rounded-xl px-5 py-3.5 shadow-xl border border-white/20 hover:border-white/40 transition-colors btn-magnetic bg-slate-800/80"
              aria-label="Get it on Google Play"
            >
              <Play className="w-6 h-6 text-[#F15A24] flex-shrink-0 fill-current" />
              <div className="text-left">
                <div className="text-[9px] text-white/50 uppercase tracking-wider font-semibold">Get it on</div>
                <div className="text-sm font-bold text-white leading-tight">Google Play</div>
              </div>
            </motion.a>
          </div>
        </ScrollReveal>

        {/* Feature highlights */}
        <ScrollReveal y={20} delay={0.15}>
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto border-t border-slate-800 pt-8">
            {[
              { value: "Free", label: "App Download" },
              { value: "4.9★", label: "App Store Rating" },
              { value: "50K+", label: "Services Booked" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
                className="text-center"
              >
                <div className="text-2xl font-display font-extrabold text-[#F15A24]">
                  {item.value}
                </div>
                <div className="text-xs text-white/50 font-medium mt-1">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
