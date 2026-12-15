import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../constants/styles";
import { sectionReveal } from "../utils/motion";
import { useScroll3D } from "../utils/useScroll3D";

interface Props {
  Component: React.ElementType;
  idName: string;
}

const SectionWrapper = (
  Component: Props["Component"],
  idName: Props["idName"]
) =>
  function HOC() {
    const ref = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    // Every block of the section swings in from the depth and sinks away again as the page scrolls.
    // Phones get a smaller version; visitors who ask their device for less motion get a calmer one (never a flat page).
    useScroll3D(ref, !!reduceMotion);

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

        <div ref={ref}>
          <Component />
        </div>
      </motion.section>
    );
  };

export default SectionWrapper;
