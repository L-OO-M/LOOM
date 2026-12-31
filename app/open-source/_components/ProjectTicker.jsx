"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from "motion/react";

function wrap(min, max, value) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/* Slow editorial marquee, same motion language as the Domains page. Four copies
   of the phrase make the -20%..-45% loop seamless. With reduced motion the
   first copy sits still and the extra copies stay out of the way. */
export function ProjectTicker({ children }) {
  const reduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const x = useTransform(baseX, (value) => `${wrap(-20, -45, value)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    baseX.set(baseX.get() + (-3 * delta) / 1000);
  });

  return (
    <div className="projects-ticker" role="img" aria-label={children}>
      <motion.div
        className="projects-ticker-track"
        style={{ x: reduced ? "0%" : x }}
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i}>{children}</span>
        ))}
      </motion.div>
    </div>
  );
}
