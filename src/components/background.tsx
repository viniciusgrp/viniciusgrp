"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";

export function Background() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.3);
  const sx = useSpring(mx, { stiffness: 40, damping: 25, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 40, damping: 25, mass: 0.8 });
  const left = useTransform(sx, (v) => `${v * 100}%`);
  const top = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-background" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #5eead4 1px, transparent 1px), linear-gradient(to bottom, #5eead4 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, black, transparent)",
        }}
      />

      <motion.div
        className="absolute size-[min(520px,70vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          left,
          top,
          background:
            "radial-gradient(circle, rgba(94,234,212,0.2) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="absolute -left-[12%] top-[12%] size-[min(560px,45vw)] rounded-full bg-accent/12 blur-[100px]"
        animate={{
          x: [0, 48, -24, 0],
          y: [0, 36, 12, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[10%] top-[40%] size-[min(480px,40vw)] rounded-full bg-accent-dim/10 blur-[110px]"
        animate={{
          x: [0, -56, 24, 0],
          y: [0, -28, 40, 0],
          scale: [1, 0.9, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-8%] left-[25%] size-[min(520px,42vw)] rounded-full bg-accent/8 blur-[120px]"
        animate={{
          x: [0, 36, -44, 0],
          y: [0, -44, -8, 0],
          opacity: [0.45, 0.75, 0.5, 0.45],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent"
        animate={{ top: ["-2%", "102%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      />

      <div className="grain-layer absolute inset-0" />
    </div>
  );
}
