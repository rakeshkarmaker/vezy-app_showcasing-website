"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Play, Clock, Sparkles } from "lucide-react";

const stats = [
  { label: "Tap & Select Service", value: "10 sec", color: "from-orange-500/10 to-orange-500/5" },
  {
    label: "Instant Match & Quote",
    value: "15 sec",
    color: "from-blue-500/10 to-blue-500/5",
  },
  {
    label: "Live GPS Tracking",
    value: "Real-time",
    color: "from-emerald-500/10 to-emerald-500/5",
  },
];

export function VideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const videoReveal = useTransform(scrollYProgress, [0, 0.3, 0.5], [0.9, 1, 1]);
  const videoOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5],
    [0.6, 1, 1],
  );
  const videoY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section
      ref={sectionRef}
      id="video"
      className="py-20 md:py-28 px-6 relative overflow-hidden bg-white"
    >
      <div className="max-w-5xl mx-auto relative">
        {/* Section header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#F15A24]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#F15A24]">
                See It in Action
              </span>
            </div>
            <h2 className="heading-section text-4xl md:text-5xl lg:text-6xl text-slate-900 mb-4">
              Watch Vezy <span className="text-[#F15A24]">come to life</span>
            </h2>
            <p className="text-slate-600 text-base max-w-xl mx-auto">
              A quick walkthrough showing how effortlessly you can book, track, and pay for home maintenance services in under 60 seconds.
            </p>
          </div>
        </ScrollReveal>

        {/* Video container */}
        <ScrollReveal delay={0.15} y={30}>
          <motion.div
            data-cursor={isPlaying ? "" : "WATCH DEMO"}
            onClick={() => !isPlaying && handlePlay()}
            style={{
              scale: videoReveal,
              opacity: videoOpacity,
              y: videoY,
            }}
            className="relative w-full aspect-video rounded-2xl overflow-hidden border border-slate-200 shadow-xl group bg-slate-900 cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
              {!isPlaying ? (
                <motion.div
                  animate={{
                    scale: isHovered ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="relative flex flex-col items-center gap-5 z-10"
                >
                  {/* Play Button */}
                  <motion.button
                    data-cursor="PLAY VIDEO"
                    onClick={handlePlay}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative size-20 rounded-full bg-[#F15A24] text-white flex items-center justify-center shadow-xl hover:bg-[#D9440F] transition-all cursor-pointer"
                  >
                    <Play className="w-8 h-8 ml-1 fill-current" />
                  </motion.button>

                  <div className="text-center">
                    <h3 className="heading-card text-2xl text-white mb-1">
                      The Vezy Experience
                    </h3>
                    <p className="text-white/60 text-xs flex items-center gap-1.5 justify-center">
                      <Clock className="w-3.5 h-3.5" />1 minute &bull; App Overview &amp; Booking
                    </p>
                  </div>
                </motion.div>
              ) : (
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&controls=1&modestbranding=1&rel=0"
                  title="Vezy App Walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </motion.div>
        </ScrollReveal>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.6,
            delay: 0.3,
            ease: [0.21, 0.47, 0.32, 0.98] as const,
          }}
          className="mt-10 grid md:grid-cols-3 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="rounded-xl bg-slate-50 border border-slate-200 p-5 text-center shadow-sm"
            >
              <p className="text-[#F15A24] text-[10px] font-extrabold uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="font-extrabold text-2xl text-slate-900">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
