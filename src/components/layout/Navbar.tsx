import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Cpu,
  Menu,
  Rocket,
  Send,
  UserRound,
  X,
} from 'lucide-react';
import { styles } from '../../constants/styles';
import { navLinks } from '../../constants';
import { logo } from '../../assets';
import { config } from '../../constants/config';
import NavSocials from '../atoms/NavSocials';
import { applyPortfolioLanguage, PortfolioLanguage } from '../../utils/translator';

/** What each card of the phone menu shows under its title. */
const MENU_CARDS: Record<string, { icon: React.ElementType; subtitle: string; accent: string }> = {
  about: {
    icon: UserRound,
    subtitle: '3 years in software',
    accent: 'from-[#915eff] to-[#22d3ee]',
  },
  work: {
    icon: BriefcaseBusiness,
    subtitle: 'Blinx · Avidhilda',
    accent: 'from-[#f59e0b] to-[#ec4899]',
  },
  skills: {
    icon: Cpu,
    subtitle: 'AI Automation · QA · SEO',
    accent: 'from-[#22d3ee] to-[#3b82f6]',
  },
  projects: {
    icon: Rocket,
    subtitle: 'QA · SEO · Front-end',
    accent: 'from-[#34d399] to-[#915eff]',
  },
  contact: { icon: Send, subtitle: "Let's work together", accent: 'from-[#7c3aed] to-[#0891b2]' },
};

const panel: Variants = {
  hidden: { opacity: 0, y: -16, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 22,
      stiffness: 260,
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
  exit: { opacity: 0, y: -12, scale: 0.97, transition: { duration: 0.15 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 14, rotateX: -25 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { type: 'spring', damping: 18, stiffness: 220 },
  },
};

const Navbar = () => {
  const [active, setActive] = useState<string | null>(null);
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [language, setLanguage] = useState<PortfolioLanguage>('en');

  useEffect(() => {
    applyPortfolioLanguage('en');
  }, []);

  const changeLanguage = (next: PortfolioLanguage) => {
    setLanguage(next);
    applyPortfolioLanguage(next);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
        setActive('');
      }
    };

    const navbarHighlighter = () => {
      const sections = document.querySelectorAll<HTMLElement>('section[id]');

      sections.forEach(current => {
        const sectionId = current.getAttribute('id');
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.getBoundingClientRect().top - sectionHeight * 0.2;

        if (sectionTop < 0 && sectionTop + sectionHeight > 0) {
          setActive(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', navbarHighlighter);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', navbarHighlighter);
    };
  }, []);

  // The phone menu closes with Escape, like any other pop-up.
  useEffect(() => {
    if (!toggle) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setToggle(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle]);

  const handleClick = (id: string) => {
    setActive(id === active ? null : id);
  };

  return (
    <nav
      className={`${styles.paddingX} nav-ambient fixed top-0 z-50 flex w-full items-center border-b border-white/[0.06] bg-[#07091b]/90 py-5 shadow-[0_8px_32px_rgba(2,4,15,0.24)] backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
        scrolled || toggle ? 'bg-[#07091b]/[0.97] shadow-[0_10px_36px_rgba(2,4,15,0.42)]' : ''
      }`}
    >
      <div className="nav-ambient__art" aria-hidden="true">
        <i className="nav-ambient__trace nav-ambient__trace--one" />
        <i className="nav-ambient__trace nav-ambient__trace--two" />
        <i className="nav-ambient__point nav-ambient__point--one" />
        <i className="nav-ambient__point nav-ambient__point--two" />
        <i className="nav-ambient__point nav-ambient__point--three" />
      </div>
      <div className="relative z-[1] mx-auto flex w-full max-w-7xl items-center justify-between gap-1 xs:gap-4">
        {/* min-w-0 + truncate let the title shrink, so it can never push the menu button off screen */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-1 xs:gap-3"
          onClick={() => {
            changeLanguage('en');
            setToggle(false);
            window.scrollTo(0, 0);
          }}
        >
          {/* ‹M› monogram: the code brackets and the gradient match the rest of the site. */}
          <img
            src={logo}
            alt=""
            className="h-8 w-8 shrink-0 object-contain drop-shadow-[0_0_10px_rgba(145,94,255,0.45)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 xs:h-10 xs:w-10"
          />
          {/* Two-line wordmark: name, then the role in the logo's gradient. */}
          {/* Its visible words are also the link's name for screen readers. */}
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-[14px] font-extrabold tracking-tight text-white xs:text-[17px] sm:text-[18px]">
              {config.html.fullName}
            </span>
            <span
              className={`mt-1 truncate bg-gradient-to-r from-[#a78bfa] to-[#22d3ee] bg-clip-text font-semibold text-transparent ${
                language === 'fr'
                  ? 'text-[9px] tracking-normal xs:text-[10px]'
                  : 'text-[8px] uppercase tracking-[0.16em] xs:text-[10px] sm:text-[11px] sm:tracking-[0.22em]'
              }`}
            >
              {config.hero.role}
            </span>
          </span>
        </Link>

        {/* Desktop navigation, then the Facebook, TikTok, Instagram and YouTube buttons */}
        {/* From 1024 px: below that, the full name, 5 links and 4 buttons do not fit on one line. */}
        <div className="hidden shrink-0 items-center gap-8 lg:flex">
          <ul className="flex list-none flex-row gap-5 xl:gap-10">
            {navLinks.map(nav => (
              <li
                key={nav.id}
                className={`${
                  active === nav.id ? 'text-white' : 'text-secondary'
                } cursor-pointer text-[18px] font-medium hover:text-white`}
                onClick={() => handleClick(nav.id)}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
              </li>
            ))}
          </ul>
          <div
            data-no-translate="true"
            className="flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1"
            aria-label="Website language"
          >
            <button
              type="button"
              onClick={() => changeLanguage('en')}
              aria-label="English"
              aria-pressed={language === 'en'}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold transition ${language === 'en' ? 'bg-[#915eff] text-white' : 'text-secondary hover:text-white'}`}
            >
              <span className="xl:hidden">EN</span>
              <span className="hidden xl:inline">English</span>
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('ar')}
              aria-label="Arabic"
              aria-pressed={language === 'ar'}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold transition ${language === 'ar' ? 'bg-[#915eff] text-white' : 'text-secondary hover:text-white'}`}
            >
              <span className="xl:hidden">AR</span>
              <span className="hidden xl:inline">Arabic</span>
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('fr')}
              aria-label="French"
              aria-pressed={language === 'fr'}
              className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-bold transition ${language === 'fr' ? 'bg-[#915eff] text-white' : 'text-secondary hover:text-white'}`}
            >
              <span className="xl:hidden">FR</span>
              <span className="hidden xl:inline">French</span>
            </button>
          </div>
          <NavSocials className="border-l border-white/15 pl-8" />
        </div>

        {/* Phones and tablets: the social buttons (from 640 px), then the menu button. */}
        {/* On phones the buttons are inside the menu instead, so the name is never cut. */}
        <div className="flex shrink-0 items-center justify-end gap-1 xs:gap-2 lg:hidden">
          <div className="hidden sm:block">
            <NavSocials />
          </div>
          <div
            data-no-translate="true"
            className="flex items-center gap-0.5 rounded-full border border-white/15 bg-white/5 p-0.5 xs:gap-1 xs:p-1"
            aria-label="Website language"
          >
            <button
              type="button"
              onClick={() => changeLanguage('en')}
              aria-label="English"
              aria-pressed={language === 'en'}
              className={`rounded-full px-1.5 py-1 text-[10px] font-bold transition xs:px-2 xs:text-[11px] ${language === 'en' ? 'bg-[#915eff] text-white' : 'text-secondary'}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('ar')}
              aria-label="Arabic"
              aria-pressed={language === 'ar'}
              className={`rounded-full px-1.5 py-1 text-[10px] font-bold transition xs:px-2 xs:text-[11px] ${language === 'ar' ? 'bg-[#915eff] text-white' : 'text-secondary'}`}
            >
              AR
            </button>
            <button
              type="button"
              onClick={() => changeLanguage('fr')}
              aria-label="French"
              aria-pressed={language === 'fr'}
              className={`rounded-full px-1.5 py-1 text-[10px] font-bold transition xs:px-2 xs:text-[11px] ${language === 'fr' ? 'bg-[#915eff] text-white' : 'text-secondary'}`}
            >
              FR
            </button>
          </div>
          <button
            type="button"
            aria-label={toggle ? 'Close menu' : 'Open menu'}
            aria-expanded={toggle}
            aria-controls="mobile-menu"
            onClick={() => setToggle(!toggle)}
            className={`relative z-30 flex h-10 w-10 items-center justify-center rounded-2xl border text-white transition-colors xs:h-11 xs:w-11 ${
              toggle ? 'border-[#915eff] bg-[#915eff]/20' : 'border-white/15 bg-white/5'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={toggle ? 'close' : 'open'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {toggle ? (
                  <X aria-hidden="true" className="h-5 w-5 xs:h-6 xs:w-6" />
                ) : (
                  <Menu aria-hidden="true" className="h-5 w-5 xs:h-6 xs:w-6" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {toggle && (
              <>
                {/* Dimmed page behind the menu; tapping it closes the menu. */}
                <motion.div
                  key="backdrop"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setToggle(false)}
                  className="fixed inset-0 top-[84px] z-10 bg-black/70"
                />

                <motion.div
                  key="menu"
                  id="mobile-menu"
                  variants={panel}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  className="fixed inset-x-3 top-[84px] z-20 origin-top-right overflow-hidden rounded-3xl border border-white/10 bg-[#0b0a24] p-3 shadow-2xl shadow-[#915eff]/20 [perspective:900px]"
                >
                  {/* A soft glow in the corner of the panel */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#915eff]/25 blur-3xl"
                  />

                  <ul className="relative grid list-none grid-cols-2 gap-2.5">
                    {navLinks.map((nav, index) => {
                      const item = MENU_CARDS[nav.id];
                      const Icon = item?.icon ?? ArrowUpRight;
                      const isActive = active === nav.id;
                      const isLast = index === navLinks.length - 1; // Contact: a full-width call to action
                      return (
                        <motion.li
                          key={nav.id}
                          variants={card}
                          className={isLast ? 'col-span-2' : ''}
                        >
                          {/* The link's name is just the title ("Contact"); number and subtitle are decoration. */}
                          <a
                            href={`#${nav.id}`}
                            onClick={() => {
                              setToggle(false);
                              handleClick(nav.id);
                            }}
                            className={`group relative flex h-full overflow-hidden rounded-2xl p-[1.5px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                              isActive || isLast
                                ? `bg-gradient-to-br ${item?.accent}`
                                : 'bg-white/10'
                            }`}
                          >
                            <span
                              className={`relative flex w-full gap-3 rounded-[15px] p-3.5 ${
                                isLast
                                  ? 'flex-row items-center bg-gradient-to-r from-[#7c3aed] to-[#0e7490]'
                                  : 'flex-col bg-[#14112f]'
                              }`}
                            >
                              <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                                  isLast ? 'bg-white/20' : `bg-gradient-to-br ${item?.accent}`
                                } shadow-lg`}
                              >
                                <Icon
                                  aria-hidden="true"
                                  className="h-5 w-5 text-white"
                                  strokeWidth={2.2}
                                />
                              </span>
                              <span className="flex min-w-0 flex-1 flex-col">
                                <span className="text-[16px] font-bold leading-tight text-white">
                                  {nav.title}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 text-[12px] leading-snug ${isLast ? 'text-white' : 'text-secondary'}`}
                                >
                                  {item?.subtitle}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`absolute right-3 top-3 text-[11px] font-bold ${isLast ? 'hidden' : 'text-white/30'}`}
                              >
                                0{index + 1}
                              </span>
                              {isLast && (
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-5 w-5 shrink-0 text-white transition-transform group-active:translate-x-0.5"
                                />
                              )}
                            </span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </ul>

                  {/* Phones only: the social buttons, which do not fit next to the name in the bar. */}
                  <motion.div
                    variants={card}
                    className="relative mt-2.5 flex items-center justify-between rounded-2xl bg-white/5 py-2.5 pl-4 pr-2.5 sm:hidden"
                  >
                    <span className="text-[14px] font-semibold text-secondary">Follow me</span>
                    <NavSocials />
                  </motion.div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
