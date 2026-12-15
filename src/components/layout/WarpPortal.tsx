import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

import { arrive } from "../../utils/sound";

/**
 * "Warp portal": the signature transition between sections.
 *
 * - When the border between two sections crosses the middle of the screen, glowing rings fly
 *   out of the depth towards the visitor, light streaks burst from the centre and a soft flash
 *   marks the arrival in the next section. Scrolling back up plays it in reverse.
 * - Anywhere on the page, scrolling fast stretches hyperspace streaks out of the centre.
 *
 * Pure CSS 3D (no WebGL), so it runs on phones too. It sits behind the content and never
 * catches clicks. Everything is driven from one animation loop that only runs while the page
 * moves (no React re-renders). Visitors who ask their device for less motion get a calm version:
 * softer rings only, with no flash and no light streaks.
 */

const COLORS = ["#915eff", "#22d3ee", "#ec4899", "#a78bfa"];
const RINGS = 4;
const STREAKS = 28;
/** How much of the screen height the portal takes to play, centred on the section border. */
const PORTAL_ZONE = 0.9;
/**
 * The SAME circle never sounds twice within this time (a finger wobbling right at its edge).
 * A different circle always sounds at once, even in a very fast flick.
 */
const SOUND_GAP_MS = 300;

const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

/** Distance from the top of the page, ignoring every transform. */
const pageTop = (el: HTMLElement) => {
  let y = 0;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop;
  return y;
};

// Fixed angles and lengths, so the burst looks the same on every visit.
const streaks = Array.from({ length: STREAKS }, (_, i) => ({
  angle: (360 / STREAKS) * i + ((i * 37) % 11),
  length: 0.6 + ((i * 53) % 10) / 10,
  color: COLORS[i % COLORS.length],
}));

export const WarpPortal = () => {
  const reduceMotion = useReducedMotion();
  const rings = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(HTMLDivElement | null)[]>([]);
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = !!reduceMotion;

    // Where each section starts (the first one, the hero, has no border above it).
    let borders: number[] = [];
    const measure = () => {
      borders = Array.from(document.querySelectorAll<HTMLElement>("#root section"))
        .map(pageTop)
        .slice(1);
    };

    let lastY = window.scrollY;
    let speed = 0; // smoothed scroll speed, in px per frame
    let frame = 0;
    let sounded = -1; // the border whose circle already made its sound (-1: none)
    let lastSound = 0; // when the last circle sound played
    let lastSoundAt = -1; // and for which border

    const draw = () => {
      const vh = window.innerHeight;
      const vmin = Math.min(window.innerWidth, vh);
      const y = window.scrollY;
      const step = Math.abs(y - lastY);
      speed += (step - speed) * 0.15;
      lastY = y;

      // 0 → 1 while the nearest section border travels from below the middle of the screen to above it.
      const middle = y + vh / 2;
      let t = -1;
      let at = -1; // which border is playing
      for (const [index, border] of borders.entries()) {
        const d = (middle - border) / (vh * PORTAL_ZONE);
        if (d > -0.5 && d < 0.5) {
          t = d + 0.5;
          at = index;
          break;
        }
      }

      const portal = t < 0 ? 0 : Math.sin(Math.PI * t); // 0 at the edges of the zone, 1 at the border

      // Rings: each one flies from far away (z -1600px) to just in front of the screen, one after the other.
      let visible = false; // is at least one ring on screen in this frame?
      rings.current.forEach((ring, i) => {
        if (!ring) return;
        const phase = t < 0 ? -1 : t * 1.6 - i * 0.2;
        if (phase <= 0 || phase >= 1) {
          ring.style.opacity = "0";
          return;
        }
        visible = true;
        const z = -1600 + phase * 2000;
        const spin = y * 0.04 * (i % 2 ? 1 : -1);
        ring.style.transform = `translate(-50%, -50%) translateZ(${z.toFixed(0)}px) rotateZ(${spin.toFixed(1)}deg)`;
        ring.style.opacity = (Math.sin(Math.PI * phase) * (calm ? 0.45 : 0.85)).toFixed(3);
      });

      // Sound: one per circle, the first frame its rings are on screen. Simple rule: if you see the
      // circle, you hear it, at any scroll speed (slow, fast, mouse wheel, keyboard, finger flick).
      if (at < 0) {
        sounded = -1; // left the circle: the next time it shows, it sounds again
      } else if (visible && at !== sounded) {
        const now = performance.now();
        const double = at === lastSoundAt && now - lastSound < SOUND_GAP_MS; // same circle, just now
        if (!double) {
          arrive();
          lastSound = now;
          lastSoundAt = at;
        }
        sounded = at;
      }

      // Streaks: as strong as the portal, or as the scroll speed, whichever is bigger.
      const warp = calm ? 0 : Math.max(portal, clamp01((speed - 4) / 40));
      lines.current.forEach((line, i) => {
        if (!line) return;
        if (warp < 0.02) {
          line.style.opacity = "0";
          return;
        }
        const s = streaks[i];
        // Scrolling down pushes the streaks outwards, as if the page flies towards you.
        const travel = (y * 1.4 + i * 97) % (vmin * 0.55);
        const radius = vmin * 0.1 + travel;
        const length = s.length * (0.3 + warp * 1.7);
        line.style.transform = `rotate(${s.angle}deg) translateY(${(-radius).toFixed(0)}px) scaleY(${length.toFixed(2)})`;
        line.style.opacity = (warp * 0.6).toFixed(3); // soft enough that text over a streak stays easy to read
      });

      if (flash.current) {
        flash.current.style.opacity = (calm ? 0 : portal * 0.45).toFixed(3);
        flash.current.style.transform = `translate(-50%, -50%) scale(${(0.6 + portal * 0.8).toFixed(2)})`;
      }

      // Keep going while the page still moves; stop (saving battery) once everything is at rest.
      frame = speed > 0.3 || portal > 0.01 ? requestAnimationFrame(draw) : 0;
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    measure();
    draw();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure); // images and lazy content move the sections
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", measure);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);


  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden [perspective:600px]"
    >
      {/* Soft flash at the moment of arrival. */}
      <div
        ref={flash}
        className="absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] rounded-full opacity-0 [background:radial-gradient(circle,rgba(145,94,255,0.55),rgba(34,211,238,0.18)_40%,transparent_70%)]"
      />

      {/* Light streaks, from the centre of the screen outwards. */}
      {streaks.map((s, i) => (
        <div
          key={`streak-${i}`}
          ref={(el) => (lines.current[i] = el)}
          className="absolute left-1/2 top-[calc(50%-90px)] h-[90px] w-[2px] origin-bottom rounded-full opacity-0"
          style={{ background: `linear-gradient(to top, transparent, ${s.color})` }}
        />
      ))}

      {/* The portal rings. */}
      {Array.from({ length: RINGS }, (_, i) => {
        const color = COLORS[i % COLORS.length];
        return (
          <div
            key={`ring-${i}`}
            ref={(el) => (rings.current[i] = el)}
            className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] rounded-full opacity-0 will-change-transform"
            style={{
              border: `2px ${i % 2 ? "dashed" : "solid"} ${color}`,
              boxShadow: `0 0 28px ${color}, inset 0 0 28px ${color}`,
            }}
          />
        );
      })}
    </div>
  );
};
