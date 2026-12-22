import React from "react";
import { motion, Variants } from "framer-motion";

import { styles } from "../../constants/styles";
import { translatePortfolioText, usePortfolioLanguage } from "../../utils/translator";

interface IHeader {
  /** Kept for the existing call sites: every header now animates on its own when it scrolls into view. */
  useMotion?: boolean;
  p: string;
  h2: string;
}

const line: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};

/** Each letter flips up from below in 3D, like a split-flap board. */
const letter: Variants = {
  hidden: { opacity: 0, rotateX: -90, y: 24 },
  show: {
    opacity: 1,
    rotateX: 0,
    y: 0,
    transition: { type: "spring", damping: 14, stiffness: 160 },
  },
};

/**
 * Section title. The letters are decoration only: the heading's accessible name comes from
 * aria-label, so screen readers (and tests) read the plain title, not one letter at a time.
 */
export const Header: React.FC<IHeader> = ({ p, h2 }) => {
  const language = usePortfolioLanguage();
  const translatedSubtitle = translatePortfolioText(p, language);
  const translatedHeading = translatePortfolioText(h2, language);
  const isArabic = language === "ar";
  return (
  <div data-no-translate="true">
    <motion.p
      dir={isArabic ? "rtl" : undefined}
      className={`${styles.sectionSubText} flex items-center gap-3 ${isArabic ? "arabic-font" : "uppercase tracking-wider"}`}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-[#915eff] to-[#22d3ee]" />
      {translatedSubtitle}
    </motion.p>
    <motion.h2
      aria-label={translatedHeading}
      dir={isArabic ? "rtl" : undefined}
      lang={isArabic ? "ar" : undefined}
      className={`${styles.sectionHeadText} [perspective:800px] ${isArabic ? "arabic-font" : ""}`}
      style={{ color: "#fff", fontWeight: 900 }}
      variants={line}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {language !== "en" ? (
        <motion.span
          variants={letter}
          initial="hidden"
          animate="show"
          className="inline-block text-[inherit] font-[inherit] leading-[inherit] tracking-[inherit] text-inherit"
          style={{ color: "inherit", fontWeight: "inherit" }}
        >
          {translatedHeading}
        </motion.span>
      ) : translatedHeading.split(" ").map((word, w) => (
        <React.Fragment key={`${word}-${w}`}>
          {w > 0 && " "}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((char, c) => (
              <motion.span
                key={c}
                variants={letter}
                className="inline-block origin-bottom text-[inherit] leading-[inherit] tracking-[inherit] [backface-visibility:hidden]"
              >
                {char}
              </motion.span>
            ))}
          </span>
        </React.Fragment>
      ))}
    </motion.h2>
  </div>
  );
};
