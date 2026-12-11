import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Mail, RotateCcw } from "lucide-react";

type Props = {
  /** "sent": the message reached my inbox. "ready": the visitor's email app still has to send it. */
  kind: "sent" | "ready";
  firstName: string;
  mailtoLink?: string;
  onReset: () => void;
};

const PARTICLES = 18;
const COLORS = ["#915eff", "#22d3ee", "#ec4899", "#a78bfa", "#34d399"];

/** Light bursting out of the badge, in 3D (some sparks come towards the visitor, some go back). */
const Burst = () => (
  <>
    {Array.from({ length: PARTICLES }, (_, i) => {
      const angle = (i / PARTICLES) * Math.PI * 2;
      const distance = 90 + (i % 3) * 35;
      return (
        <motion.span
          key={i}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full"
          style={{ background: COLORS[i % COLORS.length], boxShadow: `0 0 10px ${COLORS[i % COLORS.length]}` }}
          initial={{ x: 0, y: 0, z: 0, scale: 0, opacity: 1 }}
          animate={{
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            z: (i % 2 ? 1 : -1) * 120,
            scale: [0, 1.4, 0],
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1.3, delay: 0.55, ease: "easeOut" }}
        />
      );
    })}
  </>
);

/** A paper plane that takes off from the card and flies away in 3D, leaving a trail of light. */
const PaperPlane = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]">
    <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 400 400" preserveAspectRatio="none">
      <motion.path
        d="M200 300 C 150 230, 230 170, 290 130 S 380 40, 430 -30"
        fill="none"
        stroke="url(#trail)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 10"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <defs>
        <linearGradient id="trail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#915eff" stopOpacity="0" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
    <motion.svg
      viewBox="0 0 64 64"
      className="absolute left-1/2 top-[70%] h-14 w-14 -translate-x-1/2 drop-shadow-[0_0_14px_rgba(34,211,238,0.8)]"
      initial={{ x: 0, y: 0, z: 0, scale: 0.5, rotateZ: -20, rotateX: 50, opacity: 0 }}
      animate={{
        x: [0, -40, 90, 320],
        y: [0, -60, -150, -360],
        z: [0, 120, 60, -200],
        scale: [0.5, 1.3, 1, 0.5],
        rotateZ: [-20, -35, 10, 25],
        rotateY: [0, 25, 50, 70],
        opacity: [0, 1, 1, 0],
      }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a5f3fc" />
        </linearGradient>
      </defs>
      <path d="M4 30 L60 6 L42 58 L30 38 Z" fill="url(#plane)" />
      <path d="M30 38 L60 6 L22 33 Z" fill="#c4b5fd" />
      <path d="M30 38 L33 51 L42 58 Z" fill="#7c3aed" />
    </motion.svg>
  </div>
);

/**
 * The back of the contact card, shown after "Send": the card has flipped over in 3D, a paper plane
 * takes off and a check mark draws itself in a burst of light. The card leans towards the mouse,
 * and tapping the badge plays the celebration again.
 */
const MessageSent = ({ kind, firstName, mailtoLink, onReset }: Props) => {
  const [play, setPlay] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  // Keyboard and screen reader users land on the result, not on the hidden form.
  useEffect(() => {
    const id = setTimeout(() => heading.current?.focus({ preventScroll: true }), 650);
    return () => clearTimeout(id);
  }, []);

  const lean = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - rect.left) / rect.width - 0.5) * 18);
    tiltX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 18);
  };

  const sent = kind === "sent";

  return (
    <motion.div
      onPointerMove={lean}
      onPointerLeave={() => {
        tiltX.set(0);
        tiltY.set(0);
      }}
      style={{ rotateX: tiltX, rotateY: tiltY }}
      className="relative flex h-full min-h-[420px] flex-col items-center justify-center gap-5 rounded-2xl border border-[#915eff]/40 bg-gradient-to-br from-[#1d1650] via-[#100d25] to-[#0a1d33] p-6 text-center shadow-[0_0_60px_-15px_rgba(145,94,255,0.6)] [transform-style:preserve-3d] sm:p-10"
    >
      {/* Soft glow; clipped in its own layer so the card itself can keep its 3D depth. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#915eff]/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#22d3ee]/15 blur-3xl" />
      </div>

      <PaperPlane key={`plane-${play}`} />

      {/* The badge floats in front of the card (translateZ) and replays the celebration when tapped. */}
      <button
        type="button"
        onClick={() => setPlay((n) => n + 1)}
        aria-label="Play the animation again"
        className="relative rounded-full [transform-style:preserve-3d] [transform:translateZ(70px)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <Burst key={`burst-${play}`} />
        <motion.span
          key={`badge-${play}`}
          initial={{ scale: 0, rotateY: -180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.35 }}
          className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#0891b2] shadow-[0_0_40px_rgba(145,94,255,0.7)] ring-4 ring-white/10"
        >
          <svg viewBox="0 0 52 52" className="h-12 w-12" aria-hidden="true">
            <motion.path
              d="M14 27 L23 36 L39 17"
              fill="none"
              stroke="#fff"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.75, ease: "easeOut" }}
            />
          </svg>
        </motion.span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9 }}
        className="relative flex flex-col items-center gap-3 [transform:translateZ(40px)]"
      >
        <h3 ref={heading} tabIndex={-1} className="text-[26px] font-black text-white outline-none sm:text-[32px]">
          {sent ? "Message sent!" : "Almost there!"}
        </h3>
        <p className="max-w-sm text-[15px] leading-7 text-secondary">
          {sent
            ? `Thanks ${firstName}! Your message is in my inbox. I'll get back to you within 24 hours.`
            : `Thanks ${firstName}! Your email is ready: open your email app and press Send.`}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="relative flex flex-wrap items-center justify-center gap-3 [transform:translateZ(30px)]"
      >
        {!sent && mailtoLink && (
          <a
            href={mailtoLink}
            className="inline-flex items-center gap-2 rounded-xl bg-[#7c3aed] px-6 py-3 font-bold text-white shadow-md shadow-[#7c3aed]/30 transition-colors hover:bg-[#6d28d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Open my email app
          </a>
        )}
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition-colors hover:border-[#915eff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Write another message
        </button>
      </motion.div>
    </motion.div>
  );
};

export default MessageSent;
