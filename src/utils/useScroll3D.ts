import { RefObject, useEffect } from "react";

/**
 * Cinematic scroll-driven 3D for every block of a section (headings, paragraphs, cards...).
 *
 * 1. Fly in / fly out: a block coming up from the bottom of the screen starts far back in the
 *    distance, tipped and turned, and swings into place; a block leaving at the top tips back and
 *    sinks away. Blocks on the left of the screen come from the left and blocks on the right from
 *    the right, so rows of cards open like a book (full-width blocks alternate, like a helix).
 * 2. Momentum lean: while the page moves, every block on screen leans back in 3D like a sheet
 *    being pulled, then springs flat again when the scrolling stops.
 * 3. Reading zone: when the page is still, the middle of the screen is perfectly flat.
 *
 * It only sets the CSS `translate`, `rotate` and `transform-origin` properties of the blocks
 * (never `transform` or `opacity`), so the blocks' own framer-motion animations keep working.
 * Positions are read from the layout (offsetTop/offsetLeft), so transforms never shift them.
 */

type Tuning = {
  angle: number; // tip forwards/backwards, degrees
  turn: number; // turn left/right, degrees
  depth: number; // how far back blocks start, px
  shift: number; // how far to the side blocks start, px
  leanPerPx: number; // momentum lean per px of scroll per frame, degrees
  leanMax: number; // strongest momentum lean, degrees
};
const DESKTOP: Tuning = { angle: 44, turn: 26, depth: 340, shift: 110, leanPerPx: 0.32, leanMax: 9 };
const PHONE: Tuning = { angle: 30, turn: 16, depth: 170, shift: 40, leanPerPx: 0.22, leanMax: 6 };

/**
 * For visitors whose device asks for less motion (Windows "Animation effects" off, iOS "Reduce Motion",
 * Android "Remove animations"): still 3D, but calmer. About half the tilt and depth, no sideways
 * slide and no momentum lean, so the page never looks flat and nobody feels seasick.
 */
const gentle = (t: Tuning): Tuning => ({ ...t, angle: t.angle * 0.55, turn: t.turn * 0.5, depth: t.depth * 0.5, shift: 0, leanPerPx: 0 });

/** Share of the screen height a block takes to swing in (from the bottom) and out (at the top). */
const ENTER_ZONE = 0.42;
const EXIT_ZONE = 0.24; // small enough that a title a link jumped to (just under the navbar) stays flat

/** A block taller than this share of the screen is split: its own children get the effect. */
const SPLIT_HEIGHT = 0.8;

type Block = {
  el: HTMLElement;
  top: number;
  height: number;
  side: number; // -1 = comes from the left, 1 = from the right (smaller for full-width blocks)
  parent: Stage;
  last: string;
};
type Stage = { el: HTMLElement; top: number; active: boolean; last: string };

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
/** Smooth start and smooth finish: the swing is spread over the whole zone, with no jolt at either end. */
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Distance from the top-left of the page, ignoring every transform. */
const pageOffset = (el: HTMLElement) => {
  let x = 0;
  let y = 0;
  for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y };
};

/** The blocks to animate: the children of `root`, going one level deeper for very tall ones (grids, timelines). */
const collect = (root: HTMLElement, vh: number, depth = 0, out: HTMLElement[] = []) => {
  for (const child of Array.from(root.children)) {
    if (!(child instanceof HTMLElement) || child.offsetHeight === 0 || child.hasAttribute("data-no-scroll-3d")) continue;
    if (child.offsetHeight > vh * SPLIT_HEIGHT && child.children.length > 1 && depth < 3) {
      collect(child, vh, depth + 1, out);
    } else {
      out.push(child);
    }
  }
  return out;
};

const clearBlock = (el: HTMLElement) => {
  el.style.removeProperty("translate");
  el.style.removeProperty("rotate");
  el.style.removeProperty("transform-origin");
};
const clearStage = (el: HTMLElement) => {
  el.style.removeProperty("perspective");
  el.style.removeProperty("perspective-origin");
};


/** `calm` = the visitor asked their device for reduced motion: the gentle version plays. */
export const useScroll3D = (rootRef: RefObject<HTMLElement>, calm: boolean) => {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let blocks: Block[] = [];
    let stages: Stage[] = [];
    let frame = 0;
    // How fast the page is moving (px per frame, smoothed). Each section tracks it for itself.
    const motion = { lastY: window.scrollY, velocity: 0 };

    /** Finds the blocks and measures where they sit on the page (on load and whenever sizes change). */
    const measure = () => {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const els = collect(root, vh);
      // Start from clean blocks: draw() below writes the right 3D position for each one again.
      blocks.forEach((b) => clearBlock(b.el));
      stages.forEach((s) => clearStage(s.el));

      const stageOf = new Map<HTMLElement, Stage>();
      blocks = els.map((el, i) => {
        const parentEl = el.parentElement as HTMLElement;
        let parent = stageOf.get(parentEl);
        if (!parent) {
          parent = { el: parentEl, top: pageOffset(parentEl).y, active: false, last: "" };
          stageOf.set(parentEl, parent);
        }
        const { x, y } = pageOffset(el);
        // Which side of the screen the block sits on decides where it flies in from.
        const offCentre = (x + el.offsetWidth / 2 - vw / 2) / vw;
        const side = Math.abs(offCentre) > 0.08 ? Math.sign(offCentre) : i % 2 ? 0.6 : -0.6;
        return { el, top: y, height: el.offsetHeight, side, parent, last: "" };
      });
      stages = Array.from(stageOf.values());
      draw();
    };

    /** Places every block in 3D for the current scroll position and speed. */
    const draw = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const base = window.innerWidth < 768 ? PHONE : DESKTOP;
      const t = calm ? gentle(base) : base;

      // Scroll speed, smoothed like a spring: it builds up while scrolling and settles when it stops.
      const step = y - motion.lastY;
      // A jump (a link to a section, "back to top") is not a scroll: no lean. Leaning while the page
      // jumps would also stop the browser from keeping the target in place as content loads above it.
      if (Math.abs(step) > vh * 0.5) motion.velocity = 0;
      else motion.velocity += (step - motion.velocity) * 0.2;
      motion.lastY = y;
      if (Math.abs(motion.velocity) < 0.05) motion.velocity = 0;
      const lean = clamp(motion.velocity * t.leanPerPx, -t.leanMax, t.leanMax);

      stages.forEach((s) => (s.active = false));

      for (const b of blocks) {
        const top = b.top - y;
        const bottom = top + b.height;
        const onScreen = bottom > -vh * 0.2 && top < vh * 1.2;
        const enter = clamp((vh - top) / (vh * ENTER_ZONE), 0, 1); // 0 = below the screen, 1 = arrived
        const exit = clamp(1 - bottom / (vh * EXIT_ZONE), 0, 1); // 0 = on screen, 1 = gone above

        let tipX = 0; // tip forwards/backwards (deg)
        let turnY = 0; // turn left/right (deg)
        let z = 0; // depth (px, negative = away)
        let x = 0; // sideways (px)
        let origin = "50% 50%";
        // Far off screen a block stays flat: links to a section (and the browser's "find on page")
        // aim at where things appear, so a block posed far away would send them to the wrong place.
        // Its pose starts just outside the screen, where the visitor cannot see it switch on.
        const far = top > vh * 1.3 || bottom < -vh * 0.3;
        if (far) {
          // flat
        } else if (enter < 1) {
          // Coming in: hinged on its top edge, far back, turned towards its side.
          const a = 1 - smooth(enter);
          tipX = -t.angle * a;
          turnY = b.side * t.turn * a;
          z = -t.depth * a;
          x = b.side * t.shift * a;
          origin = "50% 0%";
        } else if (exit > 0) {
          // Leaving: hinged on its bottom edge, tipping back and sinking away.
          const a = smooth(exit);
          tipX = t.angle * a;
          turnY = -b.side * t.turn * 0.6 * a;
          z = -t.depth * a;
          origin = "50% 100%";
        }
        if (onScreen) tipX += lean; // the momentum lean, only for what the visitor can see

        let style = "";
        const angle = Math.hypot(tipX, turnY);
        if (angle > 0.05 || Math.abs(z) > 0.5 || Math.abs(x) > 0.5) {
          // One rotation around a tilted axis = tip and turn together.
          const axis = angle > 0.05 ? `${(tipX / angle).toFixed(3)} ${(turnY / angle).toFixed(3)} 0 ${angle.toFixed(2)}deg` : "none";
          style = `${x.toFixed(1)}px 0 ${z.toFixed(1)}px|${axis}|${origin}`;
        }

        if (style) b.parent.active = true;
        if (style === b.last) continue; // nothing changed: no style write
        b.last = style;
        if (!style) {
          clearBlock(b.el); // flat: no transform at all, so the block behaves exactly as before
        } else {
          const [translate, rotate, transformOrigin] = style.split("|");
          b.el.style.translate = translate;
          b.el.style.rotate = rotate;
          b.el.style.transformOrigin = transformOrigin;
        }
      }

      // Each parent gets a perspective whose vanishing point is the middle of the screen,
      // so every block on the page shares one 3D space.
      for (const s of stages) {
        const style = s.active ? `50% ${(vh / 2 - (s.top - y)).toFixed(0)}px` : "";
        if (style === s.last) continue;
        s.last = style;
        if (!style) clearStage(s.el);
        else {
          s.el.style.perspective = "1100px";
          s.el.style.perspectiveOrigin = style;
        }
      }

      // Keep animating while the lean springs back; stop (saving battery) once everything is still.
      if (motion.velocity !== 0) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    let measureFrame = 0;
    const scheduleMeasure = () => {
      cancelAnimationFrame(measureFrame);
      measureFrame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    // Anything that changes height (images, fonts, lazy content) moves the blocks: measure again.
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(root);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", scheduleMeasure);
      observer.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(measureFrame);
      blocks.forEach((b) => clearBlock(b.el));
      stages.forEach((s) => clearStage(s.el));
    };
  }, [rootRef, calm]);
};
