import { motion, useScroll, useSpring } from "framer-motion";

/** Thin gradient bar at the very top that fills up as the visitor scrolls. */
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#915eff] via-[#22d3ee] to-[#ec4899] shadow-[0_0_12px_rgba(145,94,255,0.8)]"
    />
  );
};
