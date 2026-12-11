import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { DESKTOP_3D_QUERY, useMediaQuery } from "../../utils/useMediaQuery";

// The 3D background is loaded after the page itself, so it never slows down the first screen.
const ScrollScene = lazy(() => import("../canvas/ScrollScene"));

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

const supportsWebGL = () => {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
};

/**
 * The fixed 3D scene behind every section. It fades in once the visitor scrolls past the
 * first screen (the hero has its own 3D computer), and is skipped entirely for visitors who
 * ask their OS to reduce motion or whose browser has no WebGL.
 */
export const ScrollBackground = () => {
  const reduceMotion = useReducedMotion();
  const wide = useMediaQuery(DESKTOP_3D_QUERY);
  const [ready, setReady] = useState(false);
  const { scrollY } = useScroll();
  // Never fully opaque: the background stays an atmosphere, so the text always wins.
  const opacity = useTransform(scrollY, [0, 500], [0, 0.7]);

  useEffect(() => {
    // Phones get no 3D background: it would cost battery and smooth scrolling.
    if (reduceMotion || !wide || !supportsWebGL()) return;
    // Nothing is downloaded until the visitor starts scrolling: the first screen stays light.
    const start = () => setReady(true);
    if (window.scrollY > 0) {
      start();
      return;
    }
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => window.removeEventListener("scroll", start);
  }, [reduceMotion, wide]);

  if (!ready || !wide) return null;

  return (
    <motion.div aria-hidden="true" style={{ opacity }} className="pointer-events-none fixed inset-0 z-[-1]">
      <Suspense fallback={null}>
        <ScrollScene isMobile={false} />
      </Suspense>
    </motion.div>
  );
};
