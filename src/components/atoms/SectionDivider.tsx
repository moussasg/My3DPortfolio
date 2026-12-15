import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Decorative line between two page sections: a purple gradient that fades out
 * at both ends, with a small glowing diamond in the middle that spins in 3D as the page scrolls.
 */
const SectionDivider = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  // Four full turns from the top of the page to the bottom.
  const spin = useTransform(scrollYProgress, [0, 1], [0, 1440]);
  // Spin around the vertical axis first, then tip 45° so the square reads as a diamond.
  const transform = useMotionTemplate`perspective(300px) rotateY(${spin}deg) rotate(45deg)`;

  return (
    <div aria-hidden="true" className="mx-auto max-w-7xl px-6 sm:px-16">
      <div className="relative flex items-center justify-center">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#915eff]/70 to-transparent" />
        <motion.div
          style={{ transform: reduceMotion ? "rotate(45deg)" : transform }}
          className="absolute h-2.5 w-2.5 rounded-[2px] bg-[#915eff] shadow-[0_0_12px_3px_rgba(145,94,255,0.55)]"
        />
      </div>
    </div>
  );
};

export default SectionDivider;
