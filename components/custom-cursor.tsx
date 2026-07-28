"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hoverText, setHoverText] = useState("");
  const [hoverColor, setHoverColor] = useState("#F15A24");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for outer ring follower
  const springConfig = { damping: 28, stiffness: 350, mass: 0.35 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Trail follower spring (slightly softer delay)
  const trailSpring = { damping: 32, stiffness: 220, mass: 0.5 };
  const trailX = useSpring(mouseX, trailSpring);
  const trailY = useSpring(mouseY, trailSpring);

  useEffect(() => {
    // Only run on client
    setMounted(true);

    // Disable custom cursor on touch/mobile devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setIsVisible(true);
    document.body.classList.add("custom-cursor-active");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const onMouseDown = (e: MouseEvent) => {
      const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev.slice(-4), newRipple]);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // 1. Check if target or any ancestor has data-cursor attribute
      const cursorTarget = target.closest<HTMLElement>("[data-cursor]");
      const cursorAttr = cursorTarget?.getAttribute("data-cursor");
      const cursorColorAttr = cursorTarget?.getAttribute("data-cursor-color");

      // 2. Check if target or any ancestor is interactive
      const interactiveTarget = target.closest<HTMLElement>(
        "button, a, [role='button'], [data-cursor], input, textarea, select, iframe, [onclick]"
      );

      // Color mapping
      let themeColor = "#F15A24";
      if (cursorColorAttr === "blue") themeColor = "#0066FF";
      else if (cursorColorAttr === "gold") themeColor = "#FFB800";
      else if (cursorColorAttr === "emerald") themeColor = "#10B981";
      else if (cursorColorAttr === "dark") themeColor = "#0F172A";

      setHoverColor(themeColor);

      if (cursorAttr) {
        setHoverText(cursorAttr);
        setIsHovered(true);
      } else if (interactiveTarget) {
        setHoverText("");
        setIsHovered(true);
      } else {
        setHoverText("");
        setIsHovered(false);
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [mouseX, mouseY]);

  if (!mounted || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden" aria-hidden="true">
      {/* Click Ripple Feedback Waves */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0.2, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
            }}
            style={{
              left: ripple.x - 20,
              top: ripple.y - 20,
            }}
            className="fixed w-10 h-10 rounded-full border-2 border-[#F15A24] pointer-events-none z-[99998]"
          />
        ))}
      </AnimatePresence>

      {/* Soft Liquid Trail Dot */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
        }}
        animate={{
          scale: isHovered ? 0 : 0.8,
          opacity: isHovered ? 0 : 0.35,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="fixed -top-1 -left-1 w-2 h-2 rounded-full bg-[#F15A24] pointer-events-none"
      />

      {/* Outer Spring Follower Ring */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          scale: hoverText ? 1.65 : isHovered ? 1.45 : 1,
          borderColor: hoverText
            ? hoverColor
            : isHovered
            ? "rgba(15, 23, 42, 0.9)"
            : "rgba(15, 23, 42, 0.4)",
          backgroundColor: hoverText
            ? `${hoverColor}20`
            : isHovered
            ? "rgba(15, 23, 42, 0.08)"
            : "rgba(255, 255, 255, 0.15)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="fixed -top-4 -left-4 w-8 h-8 rounded-full border-2 backdrop-blur-[2px] shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
      />

      {/* Floating Animated Text Pill Badge */}
      <AnimatePresence>
        {hoverText && (
          <motion.div
            key={hoverText}
            style={{
              x: smoothX,
              y: smoothY,
            }}
            className="fixed top-0 left-0 z-[100000] pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0, y: 8 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.6, opacity: 0, y: 8 }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className="translate-x-5 -translate-y-4 px-3 py-1 rounded-full bg-[#0F172A] text-white border shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md flex items-center gap-1.5 whitespace-nowrap"
              style={{
                borderColor: `${hoverColor}80`,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: hoverColor }}
              />
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-white">
                {hoverText}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inner Precision Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isHovered ? 0.6 : 1,
          backgroundColor: hoverText ? hoverColor : "#0F172A",
        }}
        transition={{ type: "spring", stiffness: 600, damping: 30 }}
        className="fixed -top-1.5 -left-1.5 w-3 h-3 rounded-full border-2 border-white shadow-[0_0_8px_rgba(0,0,0,0.5)]"
      />
    </div>
  );
}
