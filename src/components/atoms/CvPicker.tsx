import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, BadgeCheck, Mail } from 'lucide-react';
import { config } from '../../constants/config';
import { getCvRole, useCvRole } from '../../utils/cvRole';
import { translatePortfolioText, usePortfolioLanguage } from '../../utils/translator';
import { DESKTOP_3D_QUERY, useMediaQuery } from '../../utils/useMediaQuery';
import CvRoleSelector from './CvRoleSelector';

/**
 * One "Request CV" button for every role: the visitor picks a role, the button goes to the Contact
 * section, where WhatsApp and email open with a CV request for that role already written.
 * The CVs are not public, because they show my full name: I send the right one myself.
 */
/** Next to it, "View Projects" jumps to the projects of the same role (for example the SEO projects). */
const CvPicker = () => {
  // Shared with the 3D logo in the hero, which swings the picked role to the front.
  const selectedId = useCvRole();
  const selected = getCvRole(selectedId);
  const language = usePortfolioLanguage();
  const reduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery(DESKTOP_3D_QUERY);
  const [showMobileRequest, setShowMobileRequest] = useState(false);

  return (
    <div className="pointer-events-auto w-full">
      <div className="grid w-full max-w-2xl grid-cols-1 gap-2 self-start sm:grid-cols-2 sm:gap-2 lg:max-xl:max-w-full">
      <div className="flex flex-col items-center">
        <motion.section
          data-audience="client"
          initial={
            reduceMotion
              ? { opacity: 0, y: 4 }
              : { opacity: 0, x: isDesktop ? -120 : -64, y: isDesktop ? 0 : 32 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          whileTap={{
            scale: reduceMotion ? 1 : 0.985,
            backgroundColor: '#164651',
            borderColor: 'rgba(34, 211, 238, 0.85)',
            transition: { duration: 0.12 },
          }}
          whileHover={{
            y: reduceMotion ? 0 : -5,
            backgroundColor: '#123943',
            borderColor: 'rgba(34, 211, 238, 0.7)',
            boxShadow: '0 0 24px rgba(34, 211, 238, 0.28)',
          }}
          transition={{
            duration: reduceMotion ? 0.35 : 1,
            delay: reduceMotion ? 0 : 0.15,
            ease: 'easeOut',
          }}
          className="flex min-w-0 w-full flex-1 flex-col justify-between rounded-xl border border-[#22d3ee]/45 bg-[#101827] p-1.5 sm:p-2.5"
        >
          <div>
            <h3 className="flex min-w-0 items-center gap-1.5 text-[12px] font-bold leading-tight text-white sm:gap-2 sm:text-[15px]">
              <span
                aria-hidden="true"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#22d3ee]/15 text-[11px] text-[#67e8f9]"
              >
                1
              </span>
              <span className="min-w-0 break-words">
                {translatePortfolioText('Client', language)}
              </span>
            </h3>
            <p className="mt-1 text-[11px] leading-snug text-secondary sm:mt-1.5 sm:text-[13px] sm:leading-relaxed">
              {translatePortfolioText('Explore my projects or contact me.', language)}
            </p>
          </div>
          <div className="mt-1.5 flex flex-1 flex-col items-center justify-center gap-1 sm:mt-2 sm:gap-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg bg-[#22d3ee]/15 px-2 py-2 text-[11px] font-semibold text-[#67e8f9] transition-colors hover:bg-[#22d3ee]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-3 sm:text-[13px]"
            >
              {translatePortfolioText('Explore projects', language)}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-3 sm:text-[13px]"
            >
              {translatePortfolioText('Contact me', language)}
            </a>
          </div>
          <a
            href={config.proofs}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="See the proofs · الأدلة (PDF, opens in a new tab)"
            className="hidden"
          >
            <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="min-w-0 break-words">
              See the proofs · <span lang="ar">الأدلة</span>
            </span>
          </a>
        </motion.section>
      </div>

      <div className="flex flex-col items-center">
        <motion.section
          data-audience="company"
          initial={
            reduceMotion
              ? { opacity: 0, y: 4 }
              : { opacity: 0, x: isDesktop ? 120 : 64, y: isDesktop ? 0 : 32 }
          }
          animate={{ opacity: 1, x: 0, y: 0 }}
          whileTap={{
            scale: reduceMotion ? 1 : 0.985,
            backgroundColor: '#164651',
            borderColor: 'rgba(34, 211, 238, 0.85)',
            transition: { duration: 0.12 },
          }}
          whileHover={{
            y: reduceMotion ? 0 : -5,
            backgroundColor: '#123943',
            borderColor: 'rgba(34, 211, 238, 0.7)',
            boxShadow: '0 0 24px rgba(34, 211, 238, 0.28)',
          }}
          transition={{
            duration: reduceMotion ? 0.35 : 1,
            delay: reduceMotion ? 0 : 0.4,
            ease: 'easeOut',
          }}
          className="flex min-w-0 w-full flex-1 flex-col justify-between rounded-xl border border-[#22d3ee]/45 bg-[#101827] p-1.5 sm:p-2.5"
        >
          <h3 className="flex min-w-0 items-center gap-1.5 text-[12px] font-bold leading-tight text-white sm:gap-2 sm:text-[15px]">
            <span
              aria-hidden="true"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#915eff]/20 text-[11px] text-[#c4b5fd]"
            >
              2
            </span>
            <span className="min-w-0 break-words">
              {translatePortfolioText('Company / recruiter', language)}
            </span>
          </h3>
          <div className="mt-1.5 min-w-0 sm:mt-2">
            <CvRoleSelector context="hero" />
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-1 sm:mt-2 sm:gap-2">
            <button
              type="button"
              aria-expanded={showMobileRequest}
              onClick={() => setShowMobileRequest(true)}
              className="inline-flex items-center rounded-xl border border-[#7c3aed]/60 bg-[#7c3aed]/15 px-2 py-2 text-[11px] font-semibold text-[#c4b5fd] transition-colors hover:bg-[#7c3aed]/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:hidden"
            >
              {translatePortfolioText('Pick CV', language)}
            </button>
            <a
              href="#contact"
              className={`group relative ${showMobileRequest ? 'inline-flex' : 'hidden'} items-center gap-1.5 self-start overflow-hidden rounded-xl bg-[#7c3aed] px-2 py-2 text-white shadow-md shadow-[#7c3aed]/30 transition hover:-translate-y-0.5 hover:bg-[#6d28d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:inline-flex sm:gap-2 sm:px-3 sm:py-2.5`}
            >
              <Mail
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5 sm:h-4 sm:w-4"
                strokeWidth={2.5}
              />
              <span className="flex flex-col leading-tight">
                <span className="text-[12px] font-bold sm:text-[14px]">Request CV</span>
                <span className="hidden text-[11px] font-medium text-white xs:block">
                  {translatePortfolioText(selected.role, language)} ·{' '}
                  {translatePortfolioText('by email', language)}
                </span>
              </span>
            </a>
            <a
              href={selected.projects.href}
              aria-label={selected.projects.label}
              className="group inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/5 px-2 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[#7c3aed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-[13px]"
            >
              <span className="xs:hidden">Projects</span>
              <span className="hidden xs:inline">{selected.projects.label}</span>
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-y-0.5 sm:h-4 sm:w-4"
              />
            </a>
          </div>

          <a
            href={config.proofs}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="See the proofs · الأدلة (PDF, opens in a new tab)"
            className="hidden"
          >
            <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span className="min-w-0 break-words">
              See the proofs · <span lang="ar">الأدلة</span>
            </span>
          </a>
        </motion.section>
      </div>
      </div>
      <a
        href={config.proofs}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${translatePortfolioText('See the proofs', language)} (PDF, opens in a new tab)`}
        className="mx-auto mt-3 flex w-fit max-w-full items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-[11px] font-semibold leading-tight text-emerald-300 transition-colors hover:bg-emerald-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[12px]"
      >
        <BadgeCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>{translatePortfolioText('See the proofs', language)}</span>
      </a>
    </div>
  );
};

export default CvPicker;
