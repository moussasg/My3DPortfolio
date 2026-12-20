import { motion } from 'framer-motion';
import { config } from '../../constants/config';
import { setCvRole, useCvRole } from '../../utils/cvRole';
import { translatePortfolioText, usePortfolioLanguage } from '../../utils/translator';

interface Props {
  context: 'hero' | 'contact';
  onRoleSelect?: () => void;
}

const CvRoleSelector = ({ context, onRoleSelect }: Props) => {
  const selectedId = useCvRole();
  const language = usePortfolioLanguage();

  return (
    <fieldset data-cv-role-picker={context} className="min-w-0">
      <legend
        className={`flex items-center gap-1.5 font-semibold text-white sm:gap-2 ${
          context === 'hero' ? 'mb-1 text-[11px] sm:mb-2 sm:text-[13px]' : 'mb-2 text-[13px]'
        }`}
      >
        <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22d3ee] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22d3ee] shadow-[0_0_8px_#22d3ee]" />
        </span>
        {translatePortfolioText('Pick the CV for your role', language)}
      </legend>
      <div className="flex max-w-full flex-wrap gap-0.5 rounded-xl border border-white/10 bg-primary/60 p-1 sm:gap-1">
        {config.cvs.map(cv => {
          const checked = cv.id === selectedId;
          return (
            <label key={cv.id} className="relative cursor-pointer">
              <input
                type="radio"
                name={`cv-role-${context}`}
                value={cv.id}
                aria-label={cv.label}
                checked={checked}
                onChange={() => {
                  setCvRole(cv.id);
                  onRoleSelect?.();
                }}
                className="peer sr-only"
              />
              {checked && (
                <motion.span
                  layoutId={`cv-chip-${context}`}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#0891b2]"
                />
              )}
              <span
                className={`relative block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white ${
                  checked ? 'text-white' : 'text-secondary hover:text-white'
                }`}
              >
                <span className="md:hidden">{cv.short}</span>
                <span className="hidden md:inline">{cv.label}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

export default CvRoleSelector;
