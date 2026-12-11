import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

import { styles } from "../constants/styles";
import { sectionReveal } from "../utils/motion";

interface Props {
  Component: React.ElementType;
  idName: string;
}

/** True on screens wide enough for the 3D tilt (phones get the plain fade-up only). */
const useWideScreen = () => {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    setWide(query.matches);
    const onChange = (e: MediaQueryListEvent) => setWide(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return wide;
};

const SectionWrapper = (
  Component: Props["Component"],
  idName: Props["idName"]
) =>
  function HOC() {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const wide = useWideScreen();

    // 0 when the section's top enters the bottom of the screen, 1 when it reaches 30% from the top.
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
    // The section starts tipped back (its bottom further away) and rises flat as it arrives.
    const rotateX = useTransform(progress, [0, 1], [-16, 0]);
    const scale = useTransform(progress, [0, 1], [0.9, 1]);

    const tilt = wide && !reduceMotion;

    return (
      <motion.section
        initial="hidden"
        whileInView="show"
        variants={sectionReveal}
        // Start the entrance animation once the section's top is 10% into the screen.
        // (A share of the section, like the old `amount: 0.25`, can never be on screen
        // for very tall sections on phones, which left their content stuck out of place.)
        viewport={{ once: true, amount: "some", margin: "0px 0px -10% 0px" }}
        className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}
        id={idName}
      >
        <span className="hash-span">&nbsp;</span>

        <motion.div
          ref={ref}
          style={
            tilt
              ? { rotateX, scale, transformPerspective: 1400, transformOrigin: "50% 0%" }
              : undefined
          }
        >
          <Component />
        </motion.div>
      </motion.section>
    );
  };

export default SectionWrapper;
