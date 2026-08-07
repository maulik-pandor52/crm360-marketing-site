"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CursorSpotlight() {
  const x = useMotionValue(-240);
  const y = useMotionValue(-240);
  const smoothX = useSpring(x, { stiffness: 140, damping: 28, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 140, damping: 28, mass: 0.35 });

  useEffect(() => {
    const update = (event: PointerEvent) => {
      x.set(event.clientX - 160);
      y.set(event.clientY - 160);
    };

    window.addEventListener("pointermove", update, { passive: true });
    return () => window.removeEventListener("pointermove", update);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[5] hidden h-80 w-80 rounded-full bg-blue-400/10 blur-3xl lg:block"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
