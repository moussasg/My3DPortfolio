import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, MapPin } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { config } from '../../constants/config';
import { styles } from '../../constants/styles';
import { sectionReveal } from '../../utils/motion';
import CvPicker from '../atoms/CvPicker';
import HeroStats from '../atoms/HeroStats';
import MobileHeroCube from '../atoms/MobileHeroCube';
import { triggerHeroBurst } from '../../utils/heroBurst';
import { useMediaQuery } from '../../utils/useMediaQuery';
import { translatePortfolioText, usePortfolioLanguage } from '../../utils/translator';

// three.js and the 3D logo load after the text, so the first screen shows up immediately.
const HeroMarkCanvas = lazy(() => import('../canvas/HeroMark'));

/** Wide screens only: there the logo has its own column beside the text (tablets and phones keep the hero light). */
const HERO_3D_QUERY = '(min-width: 1024px)';

/** "3 Years in Software": a big number in a ring of light that turns slowly. */
const ExperienceBadge = () => (
  <div className="relative inline-flex self-start rounded-2xl p-[2px]">
    <span aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-2xl">
      <span className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,#915eff,#22d3ee,#ec4899,#915eff)] animate-spin-slow" />
    </span>
    <span className="sr-only">
      {config.hero.experience.value} {config.hero.experience.label}
    </span>
    <span
      aria-hidden="true"
      className="relative flex items-center gap-1.5 rounded-[14px] bg-primary px-2.5 py-1 sm:gap-2.5 sm:px-3 sm:py-1.5"
    >
      <span className="bg-gradient-to-br from-white to-[#c4b5fd] bg-clip-text text-[24px] font-black leading-none text-transparent sm:text-[32px]">
        {config.hero.experience.value}
      </span>
      <span className="flex flex-col text-[8px] font-bold uppercase leading-tight tracking-[0.12em] text-white sm:text-[11px] sm:tracking-[0.18em]">
        {config.hero.experience.label.split(' ').slice(0, 1).join(' ')}
        <span className="text-[#22d3ee]">
          {config.hero.experience.label.split(' ').slice(1).join(' ')}
        </span>
      </span>
    </span>
  </div>
);

// "…hub: 6 billion views in its first year.": on desktop the second half stays on one line with the press link.
const claimSplit = config.hero.claim.indexOf(': ') + 1;
const claimStart = config.hero.claim.slice(0, claimSplit);
const claimEnd = config.hero.claim.slice(claimSplit).trim();

/** "Verified by Campaign Middle East": the press article behind the 6 billion views claim. */
const PressLink = ({ className = '' }: { className?: string }) => (
  <a
    href={config.hero.pressSource.url}
    target="_blank"
    rel="noopener noreferrer"
    className={`group pointer-events-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#915eff]/40 bg-[#915eff]/10 py-0.5 pl-0.5 pr-2.5 leading-none text-white transition hover:border-[#915eff] hover:bg-[#915eff]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-2 sm:py-1 sm:pl-1 sm:pr-3 sm:backdrop-blur-sm ${className}`}
  >
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#915eff] sm:h-6 sm:w-6">
      <BadgeCheck
        aria-hidden="true"
        className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4"
        strokeWidth={2.5}
      />
    </span>
    <span className="text-[12px] sm:text-[13px]">
      <span className="text-[#c4b5fd]">Verified by</span>{' '}
      <span className="font-semibold">{config.hero.pressSource.publisher}</span>
    </span>
    <ArrowUpRight
      aria-hidden="true"
      strokeWidth={2.5}
      className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  </a>
);

const Hero = () => {
  const language = usePortfolioLanguage();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const show3D = useMediaQuery(HERO_3D_QUERY);

  // As the visitor scrolls past the hero, the text flies up and away and the logo tips back into the distance.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const textRotate = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const modelScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const modelRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const modelY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  // Fully visible for the first part of the scroll, so the burst (logo spin + stat cards) can be seen.
  const modelOpacity = useTransform(scrollYProgress, [0, 0.35, 0.9], [1, 1, 0.1]);

  // The visitor's first scroll fires the burst: the 3D logo spins and the stat cards fly out of it.
  // It listens to the scroll *intent* too (mouse wheel, finger swipe, scroll keys), so the show
  // starts on the very first input, before the page has even moved: fast scrollers still see it.
  useEffect(() => {
    const SCROLL_KEYS = ['ArrowDown', 'PageDown', ' ', 'End'];
    const onScroll = () => {
      if (window.scrollY > 8) triggerHeroBurst();
    };
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) triggerHeroBurst();
    };
    const onKey = (e: KeyboardEvent) => {
      if (SCROLL_KEYS.includes(e.key)) triggerHeroBurst();
    };
    onScroll(); // a reload part-way down the page shows the cards straight away
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchmove', triggerHeroBurst, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', triggerHeroBurst);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    // min-h-screen with the text in normal flow: on short screens the hero grows instead of overlapping.
    <section
      ref={sectionRef}
      className="relative mx-auto min-h-[75svh] w-full overflow-hidden lg:min-h-screen"
    >
      {/* The 3D logo in its own column on the right, beside the text. */}
      <motion.div
        className="absolute inset-y-0 right-0 hidden w-[42%] pt-[72px] lg:block xl:w-[44%]"
        style={
          reduceMotion
            ? undefined
            : {
                scale: modelScale,
                rotateX: modelRotate,
                y: modelY,
                opacity: modelOpacity,
                transformPerspective: 1200,
              }
        }
      >
        {show3D && (
          <Suspense fallback={null}>
            <HeroMarkCanvas />
          </Suspense>
        )}
        {/* Very wide screens: the numbers recruiters look for burst out of the logo on the first scroll. */}
        {show3D && <HeroStats />}
      </motion.div>

      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                y: textY,
                rotateX: textRotate,
                opacity: textOpacity,
                transformPerspective: 1200,
                transformOrigin: '50% 100%',
              }
        }
        className="pointer-events-none relative z-10"
      >
        {/* z-10 keeps the text above the 3D scene; pointer-events-none still lets visitors drag the model behind it. */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={sectionReveal}
          className={`pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-row items-start gap-5 pb-8 pt-14 xs:pb-10 xs:pt-14 sm:pb-28 sm:pt-[84px] ${styles.paddingX}`}
        >
          {/* Keep the decorative line off phones and small tablets so the content uses the full width. */}
          <div className="mt-5 hidden flex-col items-center justify-center md:flex">
            <div className="h-4 w-4 rounded-full bg-[#915EFF]" />
            <div className="violet-gradient h-32 w-[3px] sm:h-64" />
          </div>

          {/* A light first screen: name, role, one line of proof, then the CV. */}
          <div className="flex w-full max-w-3xl flex-col gap-y-2 lg:gap-y-2">
            {/* Phones prioritize a single-line greeting; tablets keep the lightweight CSS cube. */}
            <div className="flex items-center justify-between gap-2">
              <h1
                dir={language === 'ar' ? 'rtl' : 'ltr'}
                lang={language === 'ar' ? 'ar' : undefined}
                data-no-translate="true"
                className={`mt-1 text-[32px] font-black leading-[1.1] text-white xs:text-[36px] sm:text-[54px] lg:text-[64px] lg:leading-tight ${language === 'ar' ? 'arabic-font' : ''} ${language === 'en' ? 'whitespace-nowrap' : ''}`}
              >
                {language === 'en' ? (
                  <>
                    Hi, I'm <span className="text-[#915eff]">Moussa</span>
                  </>
                ) : (
                  <>
                    {translatePortfolioText("Hi, I'm", language)}{' '}
                    <bdi dir="ltr" className="text-[inherit] leading-[inherit] text-[#915eff]">
                      Moussa
                    </bdi>
                  </>
                )}
              </h1>
              <MobileHeroCube className="hidden md:flex md:mr-8 md:scale-125 lg:hidden" />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <p className="text-[18px] font-bold leading-tight text-white xs:text-[20px] sm:text-[30px]">
                {config.hero.role}
              </p>
              <ExperienceBadge />
            </div>
            {/* The press link proves the 6 billion views: on desktop it follows them on the same line. */}
            <p className="text-secondary text-[14px] leading-snug sm:text-[17px] sm:leading-relaxed lg:leading-8">
              {translatePortfolioText(claimStart, language)}{' '}
              <span className="lg:whitespace-nowrap">
                {translatePortfolioText(claimEnd, language)}{' '}
                <PressLink className="ml-1 hidden align-middle lg:inline-flex" />
              </span>
            </p>
            {/* Phones and tablets: the press link sits right under the claim. */}
            <PressLink className="self-start lg:hidden" />
            {/* Phones and tablets: this number is on the 3D cube instead, so the screen stays light. */}
            <p className="hidden text-[17px] text-white lg:block">{config.hero.result}.</p>

            <div className="mt-1">
              <p className="mb-2 w-full max-w-2xl text-center text-[14px] font-semibold tracking-wide text-white/90 sm:text-[15px]">
                {translatePortfolioText('Choose Client or Company', language)}
              </p>
              <CvPicker />
            </div>
            <p className="text-secondary flex items-center gap-1.5 text-[13px]">
              <MapPin size={14} className="shrink-0" aria-hidden="true" />
              {config.hero.location} ·{' '}
              <span className="lg:hidden">{config.hero.availabilityShort}</span>
              <span className="hidden lg:inline">{config.hero.availability}</span>
            </p>
            <div className="pointer-events-auto mt-1 flex justify-center lg:hidden">
              <a href="#about" className="flex flex-col items-center gap-y-0.5">
                <span className="text-[10px] sm:text-[13px]">Scroll Down</span>
                <div className="border-secondary flex h-[36px] w-[24px] items-start justify-center rounded-3xl border-[3px] p-0.5 sm:h-[48px] sm:w-[28px] sm:p-1">
                  <motion.div
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatType: 'loop' }}
                    className="bg-secondary mb-1 h-2 w-2 rounded-full"
                  />
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-9 z-10 hidden w-full items-center justify-center lg:flex">
        <a href="#about" className="flex flex-col items-center gap-y-0.5 sm:gap-y-1">
          <span className="text-[10px] sm:text-[13px]">Scroll Down</span>
          <div className="border-secondary flex h-[36px] w-[24px] items-start justify-center rounded-3xl border-[3px] p-0.5 sm:h-[48px] sm:w-[28px] sm:p-1">
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: 'loop',
              }}
              className="bg-secondary mb-1 h-2.5 w-2.5 rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
