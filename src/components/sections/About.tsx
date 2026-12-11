import React, { useEffect, useRef, useState } from "react";
import Tilt from "react-parallax-tilt";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Bot, Bug, CodeXml, SearchCheck } from "lucide-react";

import { services, stats } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TService, TStat } from "../../types";
import { TOUCH_QUERY, useMediaQuery } from "../../utils/useMediaQuery";

const ICONS: Record<TService["icon"], React.ElementType> = {
  automation: Bot,
  testing: Bug,
  frontend: CodeXml,
  seo: SearchCheck,
};

/**
 * A role card that flips in from the side as it scrolls into view, then tilts with the mouse.
 * The icon and title sit forward in 3D (translateZ), so they float above the card when tilted.
 */
const ServiceCard: React.FC<{ index: number } & TService> = ({ index, title, description, stack, accent, icon, projects }) => {
  const Icon = ICONS[icon];
  const touch = useMediaQuery(TOUCH_QUERY); // tilt follows the mouse; on touch screens it would fight with scrolling
  return (
    <motion.div
      className="w-full xs:w-[255px] [perspective:1000px]"
      initial={{ opacity: 0, rotateY: -70, y: 40 }}
      whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", damping: 16, stiffness: 90, delay: index * 0.12 }}
    >
      <Tilt
        tiltEnable={!touch}
        glareEnable={!touch}
        glareMaxOpacity={0.25}
        glareColor="#ffffff"
        glarePosition="all"
        tiltMaxAngleX={18}
        tiltMaxAngleY={18}
        perspective={900}
        scale={1.03}
        transitionSpeed={1500}
        className="h-full rounded-[22px] [transform-style:preserve-3d]"
      >
        <div className={`h-full rounded-[22px] bg-gradient-to-br ${accent} p-[1.5px] shadow-card [transform-style:preserve-3d]`}>
          <div className="relative flex h-full min-h-[280px] flex-col gap-3 overflow-hidden rounded-[21px] bg-tertiary px-5 py-6 sm:min-h-[320px] sm:gap-4 sm:px-6 sm:py-7 [transform-style:preserve-3d]">
            {/* Soft coloured light in the corner */}
            <div aria-hidden="true" className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accent} opacity-25 blur-2xl`} />

            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} shadow-lg sm:h-16 sm:w-16 sm:motion-safe:animate-float`}
              style={{ transform: "translateZ(60px)" }}
            >
              <Icon aria-hidden="true" className="h-8 w-8 text-white" strokeWidth={2.2} />
            </div>

            <h3 className="text-[21px] font-bold text-white" style={{ transform: "translateZ(40px)" }}>
              {title}
            </h3>
            <p className="text-secondary text-[14px] leading-6" style={{ transform: "translateZ(25px)" }}>
              {description}
            </p>
            <ul className="mt-auto flex flex-wrap gap-1.5" style={{ transform: "translateZ(30px)" }}>
              {stack.map((item) => (
                <li key={item} className="rounded-full bg-white/5 px-2.5 py-1 text-[12px] font-medium text-[#c4b5fd] ring-1 ring-white/10">
                  {item}
                </li>
              ))}
            </ul>
            {/* Jumps to this role's projects in the Projects section. */}
            <a
              href={projects}
              aria-label={`View ${title} projects`}
              className="group/link relative z-10 inline-flex items-center gap-1.5 self-start text-[14px] font-semibold text-[#22d3ee] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ transform: "translateZ(30px)" }}
            >
              View projects
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
            </a>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

/** A number that counts up from 0 the first time it scrolls into view. */
const StatCounter: React.FC<{ index: number } & TStat> = ({ index, value, suffix, label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      delay: index * 0.12,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, index]);

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl border border-white/10 bg-black-100/90 px-4 py-5 sm:px-5 sm:backdrop-blur sm:py-6">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#915eff] to-transparent" />
      {/* Screen readers get the final number straight away. */}
      <p className="sr-only">
        {value.toLocaleString("en-US")}
        {suffix} {label}
      </p>
      <p aria-hidden="true" className="bg-gradient-to-r from-white via-[#c4b5fd] to-[#22d3ee] bg-clip-text text-[26px] font-black leading-none text-transparent xs:text-[32px] sm:text-[40px] lg:text-[46px]">
        {display.toLocaleString("en-US")}
        {suffix}
      </p>
      <p aria-hidden="true" className="text-secondary mt-2 text-[11px] font-semibold uppercase leading-snug tracking-wider sm:text-[13px]">
        {label}
      </p>
    </div>
  );
};

const About = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.about} />

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="text-secondary mt-4 max-w-3xl text-[15px] leading-7 sm:text-[17px] sm:leading-[30px]"
      >
        {config.sections.about.content}
      </motion.p>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCounter key={stat.label} index={index} {...stat} />
        ))}
      </div>

      <div className="mt-16 flex flex-wrap justify-center gap-6">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
