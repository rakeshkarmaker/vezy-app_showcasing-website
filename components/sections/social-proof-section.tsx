"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";

const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    location: "Los Angeles, USA",
    avatar: "#F15A24",
    initials: "SM",
    rating: 5,
    service: "House Cleaning",
    text: "Vezy saved my weekend! I booked a deep cleaning service on Thursday evening. Omar and his team arrived right on time, super professional, and left my place spotless. The transparent $20/hr base rate was unbeatable!",
  },
  {
    id: 2,
    name: "Hassan Ali",
    location: "Hanoi City, Vietnam",
    avatar: "#0066FF",
    initials: "HA",
    rating: 5,
    service: "Aircon Servicing",
    text: "My AC unit was making loud noises in the middle of summer. I tapped 'Aircon' on the Vezy app, saw the $35/unit rate upfront, and had an expert at my door in 30 minutes. Exceptional service!",
  },
  {
    id: 3,
    name: "Linh N.",
    location: "San Jose, USA",
    avatar: "#10B981",
    initials: "LN",
    rating: 5,
    service: "Plumbing Repair",
    text: "The live GPS tracking feature on the app is brilliant. I knew exactly when the plumber was arriving. Fixed a stubborn kitchen sink leak with zero mess.",
  },
  {
    id: 4,
    name: "Carlos R.",
    location: "Chicago, USA",
    avatar: "#FFB800",
    textColor: "#0F172A",
    initials: "CR",
    rating: 5,
    service: "Electrician",
    text: "No hidden fees, background-checked electricians, and an instant digital invoice sent to my email. Vezy is now my go-to app for all home repairs.",
  },
  {
    id: 5,
    name: "Emily W.",
    location: "San Francisco, USA",
    avatar: "#8B5CF6",
    initials: "EW",
    rating: 5,
    service: "Upholstery Cleaning",
    text: "Got my sofa deep cleaned after moving in. Looks brand new! The customer support team was super helpful and responsive throughout.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.55,
      ease: [0.21, 0.47, 0.32, 0.98] as const,
    },
  }),
};

export function SocialProofSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="section-pad px-6 bg-[#F8FAFC] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, #F15A24 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <ScrollReveal y={24} delay={0}>
          <div className="text-center mb-14">
            <span className="text-eyebrow text-[#F15A24] font-bold block mb-3">✦ Verified Reviews</span>
            <h2 className="heading-section text-3xl sm:text-4xl lg:text-5xl text-slate-900">
              Loved by 50,000+ Homeowners
            </h2>
            <p className="text-slate-600 mt-3 max-w-md mx-auto text-sm">
              See what real customers say about our vetted home service professionals.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              custom={i}
              data-cursor="5-STAR REVIEW"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={shouldReduceMotion ? {} : { y: -6, boxShadow: "0 16px 40px rgba(15,23,42,0.08)" }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col gap-4 shadow-sm cursor-pointer"
            >
              {/* Top Row: Stars + Service pill */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="size-4 fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-[#F15A24] bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100">
                  {t.service}
                </span>
              </div>

              {/* Quote */}
              <p className="text-xs text-slate-600 leading-relaxed flex-1 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div
                  className="size-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-xs text-white"
                  style={{
                    backgroundColor: t.avatar,
                    color: t.textColor ?? "white",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{t.name}</p>
                  <p className="text-[10px] text-slate-500">{t.location}</p>
                </div>
                <div className="ml-auto flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="size-3" />
                  <span>Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Second row — 2 cards */}
        <div className="mt-6 grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {testimonials.slice(3).map((t, i) => (
            <motion.div
              key={t.id}
              custom={i + 3}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={shouldReduceMotion ? {} : { y: -6, boxShadow: "0 16px 40px rgba(15,23,42,0.08)" }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 flex flex-col gap-4 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="size-4 fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-[#0066FF] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  {t.service}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed flex-1 italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div
                  className="size-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 shadow-xs text-white"
                  style={{
                    backgroundColor: t.avatar,
                    color: t.textColor ?? "white",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{t.name}</p>
                  <p className="text-[10px] text-slate-500">{t.location}</p>
                </div>
                <div className="ml-auto flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="size-3" />
                  <span>Verified</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
