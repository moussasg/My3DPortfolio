import { motion } from "framer-motion";
import { ArrowDown, BadgeCheck, Mail } from "lucide-react";
import { config } from "../../constants/config";
import { setCvRole, useCvRole } from "../../utils/cvRole";

/**
 * One "Request CV" button for every role: the visitor picks a role, the button goes to the Contact
 * section, where WhatsApp and email open with a CV request for that role already written.
 * The CVs are not public, because they show my full name: I send the right one myself.
 */
/** Next to it, "View Projects" jumps to the projects of the same role (for example the SEO projects). */
const CvPicker = () => {
  // Shared with the 3D logo in the hero, which swings the picked role to the front.
  const selectedId = useCvRole();
  const selected = config.cvs.find((cv) => cv.id === selectedId) ?? config.cvs[0];

  return (
    <div className="pointer-events-auto flex flex-col gap-3 self-start">
      <fieldset>
        {/* Bright and bold with a pulsing dot: the first thing a recruiter should do on this screen. */}
        <legend className="mb-2.5 flex items-center gap-2 text-[14px] font-semibold text-white sm:text-[15px]">
          <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22d3ee] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]" />
          </span>
          Pick the CV for your role
        </legend>
        <div className="inline-flex max-w-full gap-0.5 rounded-full border border-white/10 xs:gap-1 bg-primary/80 p-1 sm:bg-primary/60 sm:backdrop-blur-sm">
          {config.cvs.map((cv) => {
            const checked = cv.id === selectedId;
            return (
              <label key={cv.id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="cv-role"
                  value={cv.id}
                  aria-label={cv.label}
                  checked={checked}
                  onChange={() => setCvRole(cv.id)}
                  className="peer sr-only"
                />
                {/* The highlight slides from chip to chip. */}
                {checked && (
                  <motion.span
                    layoutId="cv-chip"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#0891b2]"
                  />
                )}
                <span
                  className={`relative block whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-medium xs:px-3 transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white ${
                    checked ? "text-white" : "text-secondary hover:text-white"
                  }`}
                >
                  {/* Short names up to 768 px wide: five full names only fit on one row on bigger screens. */}
                  <span className="md:hidden">{cv.short}</span>
                  <span className="hidden md:inline">{cv.label}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center gap-3">
      <a
        href="#contact"
        className="group relative inline-flex items-center gap-3 self-start overflow-hidden rounded-xl bg-[#7c3aed] px-4 py-3 text-white xs:px-5 xs:py-2.5 shadow-md shadow-[#7c3aed]/30 transition hover:-translate-y-0.5 hover:bg-[#6d28d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <Mail aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-y-0.5" strokeWidth={2.5} />
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-bold">Request CV</span>
          {/* Phones: the picked chip already says which CV, so this line is left out to keep both buttons on one row. */}
          <span className="hidden text-[12px] font-medium text-white xs:block">{selected.role} · by email</span>
        </span>
      </a>
      <a
        href={selected.projects.href}
        // Phones show just "Projects"; the full name ("View SEO Projects") stays for screen readers.
        aria-label={selected.projects.label}
        className="group inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#7c3aed] xs:px-5 sm:backdrop-blur-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span className="xs:hidden">Projects</span>
        <span className="hidden xs:inline">{selected.projects.label}</span>
        <ArrowDown aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
      </a>
      </div>
      {/* Every claim on this page, backed by a document: the press article, the work letters and the certificates (one PDF on Google Drive). */}
      <a
        href={config.proofs}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="See the proofs · الدلائل (PDF, opens in a new tab)"
        className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3.5 py-1.5 text-[14px] font-semibold text-emerald-300 transition-colors hover:bg-emerald-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <BadgeCheck aria-hidden="true" className="h-4 w-4" />
        See the proofs · <span lang="ar">الدلائل</span>
      </a>
    </div>
  );
};

export default CvPicker;
