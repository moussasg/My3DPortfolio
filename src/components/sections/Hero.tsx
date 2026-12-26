import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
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

const HeroMarkCanvas = lazy(() => import('../canvas/HeroMark'));
const HERO_3D_QUERY = '(min-width: 1280px)';

// "…hub: 6 billion views in its first year.": on desktop the second half stays on one line with the press link.

/** "Verified by Campaign Middle East": the press article behind the 6 billion views claim. */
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
  const modelOpacity = useTransform(scrollYProgress, [0, 0.35, 0.9], [1, 1, 0.1]);

  useEffect(() => {
    const scrollKeys = ['ArrowDown', 'PageDown', ' ', 'End'];
    const onScroll = () => {
      if (window.scrollY > 8) triggerHeroBurst();
    };
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 0) triggerHeroBurst();
    };
    const onKey = (event: KeyboardEvent) => {
      if (scrollKeys.includes(event.key)) triggerHeroBurst();
    };
    const onPointerMove = () => triggerHeroBurst();
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchmove', triggerHeroBurst, { passive: true });
    window.addEventListener('touchstart', triggerHeroBurst, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', triggerHeroBurst);
      window.removeEventListener('touchstart', triggerHeroBurst);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    // min-h-screen with the text in normal flow: on short screens the hero grows instead of overlapping.
    <section
      ref={sectionRef}
      className="relative mx-auto min-h-[75svh] w-full overflow-hidden lg:min-h-[82svh] xl:min-h-screen"
    >
      {/* A quiet perspective field gives the hero depth before the 3D mark loads. */}
      <div className="hero-depth absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-depth__glow" />
        <div className="hero-depth__grid" />
        <div className="hero-depth__orbit hero-depth__orbit--outer" />
        <div className="hero-depth__orbit hero-depth__orbit--inner" />
        <div className="hero-depth__core" />
      </div>
      <motion.div
        className="absolute inset-y-0 right-0 hidden w-[42%] pt-[72px] xl:block xl:w-[44%]"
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
          className={`pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-row items-start gap-5 pb-8 pt-20 xs:pb-10 xs:pt-20 sm:pb-28 sm:pt-[84px] ${styles.paddingX}`}
        >
          {/* Keep the decorative line off phones and small tablets so the content uses the full width. */}
          <div className="mt-5 hidden flex-col items-center justify-center md:flex">
            <div className="h-4 w-4 rounded-full bg-[#915EFF]" />
            <div className="violet-gradient h-32 w-[3px] sm:h-64" />
          </div>

          {/* A light first screen: name, role, one line of proof, then the CV. */}
          <div className="flex w-full max-w-3xl flex-col gap-y-2 xl:max-w-[52%] lg:gap-y-2 lg:max-xl:max-w-none">
            {/* Keep the greeting on one line on phones. */}
            <div className="flex items-center justify-between gap-2">
              <h1
                dir={language === 'ar' ? 'rtl' : 'ltr'}
                lang={language === 'ar' ? 'ar' : undefined}
                data-no-translate="true"
                className={`mt-1 font-black leading-[1.1] text-white lg:leading-tight ${
                  language === 'fr'
                    ? 'whitespace-nowrap text-[28px] xs:text-[32px] sm:text-[48px] lg:text-[58px]'
                    : 'text-[32px] xs:text-[36px] sm:text-[54px] lg:text-[64px]'
                } ${language === 'ar' ? 'arabic-font' : ''} ${language === 'en' ? 'whitespace-nowrap' : ''}`}
              >
                {language === 'en' ? (
                  <>
                    Hi, I'm <span className="text-[#915eff]">Moussa</span>
                  </>
                ) : (
                  <>
                    {translatePortfolioText("Hi, I'm", language)}{' '}
                    <bdi
                      dir={language === 'ar' ? 'rtl' : 'ltr'}
                      className="text-[inherit] leading-[inherit]"
                      style={{ color: '#915eff' }}
                    >
                      {translatePortfolioText('Moussa', language)}
                    </bdi>
                  </>
                )}
              </h1>
            </div>
            <div className="flex items-center justify-between gap-4">
              <p
                dir={language === 'ar' ? 'rtl' : 'ltr'}
                className="max-w-2xl text-[15px] font-medium leading-relaxed text-secondary sm:text-[18px]"
              >
                <span
                  dir={language === 'ar' ? 'rtl' : 'ltr'}
                  className="bg-gradient-to-r from-[#c4b5fd] via-[#22d3ee] to-[#c4b5fd] bg-clip-text font-bold text-transparent"
                >
                  {translatePortfolioText('3 years', language)}
                </span>{' '}
                {translatePortfolioText(
                  'turning complex challenges into dependable software.',
                  language
                )}
              </p>
              <MobileHeroCube className="hidden shrink-0 md:flex md:scale-110 xl:hidden" />
            </div>
            <p className="max-w-2xl text-[13px] leading-relaxed text-secondary sm:text-[15px]">
              {translatePortfolioText(config.hero.claim, language)}{' '}
              <a
                href="https://campaignme.com/blinx-hits-6-billion-views-in-year-one-of-operations/"
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto inline-flex items-center gap-1 font-semibold text-[#c4b5fd] underline decoration-[#915eff]/60 underline-offset-4 transition-colors hover:text-[#22d3ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {config.hero.pressSource.publisher}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </p>
            <p className="text-[13px] font-semibold leading-relaxed text-[#c4b5fd] sm:text-[15px]">
              {translatePortfolioText(config.hero.result, language)}
            </p>
            <div className="mt-5 sm:mt-7">
              <p className="mb-4 w-full max-w-2xl text-center text-[14px] font-semibold tracking-wide text-white/90 sm:mb-5 sm:text-[15px]">
                {translatePortfolioText('Choose Client or Company', language)}
              </p>
              <CvPicker />
            </div>
            <p className="text-secondary mt-4 flex items-center gap-1.5 text-[13px] sm:mt-5">
              <MapPin size={14} className="shrink-0" aria-hidden="true" />
              {config.hero.location} ·{' '}
              <span className="lg:hidden">{config.hero.availabilityShort}</span>
              <span className="hidden lg:inline">{config.hero.availability}</span>
            </p>
            <MobileHeroCube className="mx-auto mt-1 scale-75 sm:hidden" />
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-9 z-10 hidden w-full items-center justify-center lg:flex">
        <a href="#about" className="flex flex-col items-center gap-y-0.5 sm:gap-y-1">
          <span className="whitespace-nowrap text-[10px] sm:text-[13px]">
            {translatePortfolioText('Scroll Down', language)}
          </span>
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
