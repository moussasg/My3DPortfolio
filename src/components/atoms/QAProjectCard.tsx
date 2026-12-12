import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ExternalLink, Lock, PlayCircle } from "lucide-react";
import { TQAProject } from "../../types";
import LiveDemo from "./LiveDemo";

type Props = TQAProject & { index?: number };

const cardClasses = `group relative block h-full w-full overflow-hidden text-left
  rounded-2xl border border-white/10 bg-tertiary
  shadow-xl transition-all duration-500
  hover:-translate-y-2 hover:border-[#915eff]/60
  hover:shadow-[#915eff]/20`;

export default function QAProjectCard({ category, title, description, url, privateNote, image, imageAlt, demo, tags, index = 0 }: Props) {
  // A soft light that follows the mouse over the card.
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(145, 94, 255, 0.18), transparent 70%)`;
  // Private projects have no public link: hovering (desktop) or tapping (phones) shows why.
  const isPrivate = !url;
  const [showPrivate, setShowPrivate] = useState(false);

  const trackMouse = {
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    onMouseLeave: () => {
      mouseX.set(-400);
      mouseY.set(-400);
      setShowPrivate(false);
    },
  };

  const content = (
    <>
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10"
      />

      {/* Background image */}
      <div className="relative h-64 overflow-hidden">
        {demo ? (
          <>
            <LiveDemo demo={demo} label={imageAlt} />
            <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22d3ee] shadow-[0_0_6px_#22d3ee]" />
              Live preview
            </span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-tertiary to-transparent" />
          </>
        ) : (
          <>
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform
              duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t
              from-tertiary via-tertiary/30 to-transparent" />
          </>
        )}

        <div className="absolute right-3 top-10 rounded-full
          border border-cyan-400/30 bg-tertiary/70 p-2.5
          text-cyan-400 sm:backdrop-blur-md">
          {isPrivate ? <Lock size={22} aria-hidden="true" /> : <PlayCircle size={22} />}
        </div>

        <span className="absolute bottom-4 left-5 rounded-full
          bg-tertiary/80 px-3 py-1 text-xs font-semibold
          text-cyan-300 ring-1 ring-cyan-400/30">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white
            group-hover:text-cyan-300 transition-colors">
            {title}
          </h3>
        </div>

        <p className="text-secondary mb-5 text-sm leading-6">
          {description}
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-white/5 px-3 py-1
              text-xs text-cyan-300 ring-1 ring-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {isPrivate ? (
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
            <Lock size={16} aria-hidden="true" />
            Private project
            <span className="text-secondary font-normal md:hidden">· tap for details</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm
            font-semibold text-cyan-400">
            Explore Project
            <ExternalLink
              size={16}
              className="transition-transform
              group-hover:translate-x-1"
            />
          </div>
        )}
      </div>

      {/* Private project: the explanation slides over the card on hover (desktop) or tap (phones). */}
      {isPrivate && (
        <div
          aria-hidden={!showPrivate}
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-tertiary/95 p-8 text-center transition-opacity duration-300 md:group-hover:opacity-100 ${
            showPrivate ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-[#ec4899] shadow-lg shadow-amber-500/30">
            <Lock className="h-8 w-8 text-white" aria-hidden="true" strokeWidth={2.2} />
          </span>
          <span className="text-xl font-bold text-white">Private project</span>
          <span className="max-w-xs text-sm leading-6 text-slate-300">{privateNote}</span>
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-cyan-300 ring-1 ring-white/15">
            Happy to walk you through it in an interview
          </span>
        </div>
      )}
    </>
  );

  return (
    // The card swings in from the back, like a door opening, as it scrolls into view.
    <motion.div
      className="h-full min-w-0 [perspective:1200px]"
      initial={{ opacity: 0, rotateX: 35, y: 60 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", damping: 18, stiffness: 80, delay: index * 0.12 }}
    >
      {isPrivate ? (
        // Not a link: tapping the card (or pressing Enter/Space on it) shows the private-project note.
        <div
          role="button"
          tabIndex={0}
          aria-expanded={showPrivate}
          aria-label={`${title} (private project, show details)`}
          onClick={() => setShowPrivate((v) => !v)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setShowPrivate((v) => !v);
            }
          }}
          {...trackMouse}
          className={`${cardClasses} cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
        >
          {content}
        </div>
      ) : (
        <a href={url} target="_blank" rel="noopener noreferrer" {...trackMouse} className={cardClasses}>
          {content}
        </a>
      )}
    </motion.div>
  );
}
