import type { FC } from "react";
import { motion } from "framer-motion";

import { styles } from "../../constants/styles";
import { translatePortfolioText, usePortfolioLanguage } from "../../utils/translator";

interface IHeader {
  /** Kept for the existing call sites: every header now animates on its own when it scrolls into view. */
  useMotion?: boolean;
  p: string;
  h2: string;
}

/**
 * Section title. The letters are decoration only: the heading's accessible name comes from
 * aria-label, so screen readers (and tests) read the plain title.
 */
export const Header: FC<IHeader> = ({ p, h2 }) => {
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
      // Keep the heading visible through language rerenders. The in-view state can
      // reset after the translated layout changes, leaving the title at opacity 0.
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {translatedHeading}
    </motion.h2>
  </div>
  );
};
