import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { PointerEvent } from 'react';

import { logo } from '../../assets';
import { stats } from '../../constants';
import { useHeroBurst } from '../../utils/heroBurst';

/**
 * Phones and tablets: a glass cube in pure CSS 3D (no three.js, so it stays light), next to the name.
 * - It turns slowly by itself and shows the logo and the numbers recruiters look for.
 * - It turns with the visitor's finger: scrolling down spins it and tips it back (like the laptop logo).
 * - On the first scroll it plays the same "burst" as the laptop logo: a fast spin and two shockwaves.
 * The same numbers are written out further down the page, so the cube is hidden from screen readers.
 */

const SIZE = 72; // one face, in px
const HALF = SIZE / 2;

/** 20000 → "20K+", 200 → "200+": short enough for a small face. */
const short = (value: number, suffix: string) =>
  value >= 10000 ? `${value / 1000}K${suffix}` : `${value.toLocaleString('en-US')}${suffix}`;

const pick = (pattern: RegExp) => stats.find(stat => pattern.test(stat.label));

// The four sides, in the order they turn to the front.
const SIDES = [
  { turn: 0, stat: undefined, label: '' }, // the logo
  { turn: 90, stat: pick(/defects/i), label: 'Defects verified' },
  { turn: 180, stat: pick(/playwright/i), label: 'Playwright tests' },
  { turn: 270, stat: pick(/seo/i), label: 'SEO entries live' },
];

// Solid faces that hide their back side: the text on the far faces never shows through mirrored.
const faceClass =
  'absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-[#915eff]/70 bg-[#120d33] shadow-[inset_0_0_22px_rgba(145,94,255,0.45)] [backface-visibility:hidden]';

const preserve3d = { transformStyle: 'preserve-3d' as const };

const MobileHeroCube = ({ className = '' }: { className?: string }) => {
  const burst = useHeroBurst();
  const reduceMotion = useReducedMotion();
  const play = burst && !reduceMotion;

  // Scroll-linked turn: a full turn over the first 300 px, so even a short swipe spins it
  // while it is still on screen (half a turn for calm visitors).
  const { scrollY } = useScroll();
  const scrollTurn = useTransform(scrollY, [0, 300], [0, reduceMotion ? 180 : 360]);
  const scrollTip = useTransform(scrollY, [0, 300], [0, reduceMotion ? 10 : 25]);
  const pointerX = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 180, damping: 24 });

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    pointerX.set(-y * 22);
    pointerY.set(x * 28);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      data-mobile-hero-cube
      aria-hidden="true"
      className={`relative flex shrink-0 items-center justify-center ${className}`}
      style={{ width: SIZE * 1.45, height: SIZE * 1.5, perspective: 600, rotateX: pointerX, rotateY: pointerY, touchAction: 'none' }}
      onPointerMove={trackPointer}
      onPointerLeave={resetPointer}
      onPointerUp={resetPointer}
    >
      {/* A soft glow on the "floor" under the cube. */}
      <span className="absolute bottom-0 left-1/2 h-5 w-24 -translate-x-1/2 rounded-full bg-[#915eff]/45 blur-xl" />

      {/* Shockwaves: two rings lying flat, racing outwards when the burst fires. */}
      {[0, 1].map(i => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 rounded-full border-2 border-[#22d3ee]"
          style={{ width: SIZE, height: SIZE, marginLeft: -HALF, marginTop: -HALF, rotateX: 72 }}
          initial={false}
          animate={play ? { scale: [0.4, 2.6], opacity: [0.9, 0] } : { scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.55, delay: i * 0.08, ease: 'easeOut' }}
        />
      ))}

      {/* 1. The turn that follows the visitor's scroll. */}
      <motion.div
        style={{
          width: SIZE,
          height: SIZE,
          rotateY: scrollTurn,
          rotateX: scrollTip,
          ...preserve3d,
        }}
      >
        {/* 2. The burst: two fast turns and a pulse. Ease out: full speed on the first frame, no slow start. */}
        <motion.div
          className="h-full w-full"
          style={preserve3d}
          initial={false}
          animate={play ? { rotateY: 720, scale: [1, 1.3, 1] } : { rotateY: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* 3. The slow turn by itself, tipped towards the visitor so the top face shows too. */}
          <div
            className="relative h-full w-full animate-cube-turn motion-reduce:animate-none"
            style={{ ...preserve3d, transform: 'rotateX(-22deg) rotateY(-30deg)' }}
          >
            {SIDES.map(({ turn, stat, label }) => (
              <div
                key={turn}
                className={faceClass}
                style={{ transform: `rotateY(${turn}deg) translateZ(${HALF}px)` }}
              >
                {stat ? (
                  <>
                    <span className="bg-gradient-to-r from-white via-[#c4b5fd] to-[#22d3ee] bg-clip-text text-[22px] font-black leading-none text-transparent">
                      {short(stat.value, stat.suffix)}
                    </span>
                    <span className="mt-1.5 px-1 text-center text-[8.5px] font-bold uppercase leading-tight tracking-wider text-[#c4b5fd]">
                      {label}
                    </span>
                  </>
                ) : (
                  <img src={logo} alt="" className="h-11 w-11" />
                )}
              </div>
            ))}
            {/* Top and bottom: glowing glass. */}
            {[90, -90].map(tip => (
              <div
                key={tip}
                className={`${faceClass} bg-gradient-to-br from-[#5b3bb0] via-[#120d33] to-[#16707f]`}
                style={{ transform: `rotateX(${tip}deg) translateZ(${HALF}px)` }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default MobileHeroCube;
