import { useEffect, useRef } from "react";
import { animate, motion } from "framer-motion";

import { stats } from "../../constants";
import { useHeroBurst } from "../../utils/heroBurst";

/**
 * Three glass cards with the numbers recruiters look for. On the first scroll they burst out of
 * the 3D logo, spin into place around it, count up, catch a sweep of light and keep floating.
 * The same numbers are written out further down the page, so these cards are hidden from screen readers.
 */

// Only numbers the hero text does not already say: "3 Years in software" (badge next to the role)
// and "5,000+ defects verified" (line under the press link) are left out, and the 40% result of the
// Blinx QA framework (from the QA project card) takes their place.
const HERO_STATS = [
  ...stats.filter((stat) => !/years|defects/i.test(stat.label)),
  { value: 40, suffix: "%", label: "Less manual regression work" },
];

// Where each card lands (two corners above the logo, one centred below it) and how it tilts towards the logo.
const SLOTS = [
  { place: "left-[3%] top-[27%]", from: { x: 170, y: 210 }, tilt: 16 },
  { place: "right-[3%] top-[27%]", from: { x: -170, y: 210 }, tilt: -16 },
  { place: "left-[calc(50%-95px)] bottom-[8%]", from: { x: 0, y: -220 }, tilt: 0 },
];

/** Counts from 0 to `value` once `start` turns true (writes the text directly: no re-render per frame). */
const CountUp = ({ value, suffix, start, delay }: { value: number; suffix: string; start: boolean; delay: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!start || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 0.8,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v).toLocaleString("en-US")}${suffix}`),
    });
    return () => controls.stop();
  }, [start, value, suffix, delay]);
  return <span ref={ref}>0{suffix}</span>;
};

const HeroStats = () => {
  const burst = useHeroBurst();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden [perspective:1000px] xl:block">
      {HERO_STATS.map((stat, i) => {
        const slot = SLOTS[i % SLOTS.length];
        const delay = i * 0.05; // the first card right away, the others just after (fast scrollers see it)
        return (
          <motion.div
            key={stat.label}
            className={`absolute ${slot.place} w-[190px]`}
            initial={false}
            animate={
              burst
                ? { opacity: 1, x: 0, y: 0, z: 0, scale: 1, rotateY: slot.tilt, rotateX: 0 }
                : { opacity: 0, x: slot.from.x, y: slot.from.y, z: -400, scale: 0.2, rotateY: slot.tilt * -8, rotateX: 50 }
            }
            transition={{ type: "spring", damping: 20, stiffness: 260, delay: burst ? delay : 0 }}
          >
            {/* Gentle float once landed, each card out of step with the others. */}
            <motion.div
              animate={burst ? { y: [0, -8, 0] } : { y: 0 }}
              transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: delay + 0.8 }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#915eff]/70 via-[#22d3ee]/40 to-[#ec4899]/60 p-[1.5px] shadow-[0_0_30px_rgba(145,94,255,0.35)]"
            >
              <div className="relative rounded-[15px] bg-[#0f0b2a]/85 px-4 py-3">
                <p className="bg-gradient-to-r from-white via-[#c4b5fd] to-[#22d3ee] bg-clip-text font-black leading-none text-transparent text-[34px]">
                  <CountUp value={stat.value} suffix={stat.suffix} start={burst} delay={delay + 0.1} />
                </p>
                <p className="mt-1.5 text-[12px] font-semibold uppercase leading-snug tracking-wider text-[#c4b5fd]">
                  {stat.label}
                </p>
              </div>
              {/* A sweep of light across the glass, right after the card lands. */}
              <motion.span
                initial={false}
                animate={burst ? { x: ["-120%", "220%"] } : { x: "-120%" }}
                transition={{ duration: 1.1, delay: delay + 0.35, ease: "easeInOut" }}
                className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HeroStats;
