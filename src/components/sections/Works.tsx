import { useEffect, useRef, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, useInView } from "framer-motion";

import { ViewMyweb } from "../../assets";
import { SectionWrapper } from "../../hoc";
import { aiProjects, projects, qaProjects, seoProjects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";
import QAProjectCard from "../atoms/QAProjectCard";
import { TOUCH_QUERY, useMediaQuery } from "../../utils/useMediaQuery";
import { translatePortfolioText, usePortfolioLanguage } from "../../utils/translator";

/**
 * A full-page capture of the site that scrolls down to the footer and back up, like a visitor
 * browsing it, while the card is on screen (desktop and phones). Hovering pauses it.
 */
const SitePreview = ({ src, alt }: { src: string; alt: string }) => {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const inView = useInView(frame, { amount: 0.4 });
  const [distance, setDistance] = useState(0);

  // How far the page can scroll inside the frame (re-measured when the card or image resizes).
  useEffect(() => {
    const f = frame.current;
    const i = img.current;
    if (!f || !i) return;
    const measure = () => setDistance(Math.max(i.offsetHeight - f.clientHeight, 0));
    const observer = new ResizeObserver(measure);
    observer.observe(f);
    observer.observe(i);
    return () => observer.disconnect();
  }, []);

  // About 70 px per second, whatever the page length.
  const seconds = Math.min(Math.max(distance / 70 / 0.8, 6), 20);

  return (
    <div ref={frame} className="h-full w-full overflow-hidden rounded-2xl bg-black-100">
      <img
        ref={img}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`block w-full will-change-transform group-hover/preview:[animation-play-state:paused] ${
          distance > 0 ? "animate-site-scroll" : ""
        } ${inView ? "" : "[animation-play-state:paused]"}`}
        style={{ ["--scroll-distance" as string]: `-${distance}px`, animationDuration: `${seconds}s` }}
      />
      <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15">
        <span className="h-1.5 w-1.5 rounded-full bg-[#22d3ee] shadow-[0_0_6px_#22d3ee]" />
        Live preview
      </span>
    </div>
  );
};

/** A short screen recording of the site: muted, looping, and only playing while the card is on screen. */
const SiteVideo = ({ src, poster, label }: { src: string; poster: string; label: string }) => {
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(video, { amount: 0.4 });
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {}); // a blocked autoplay just leaves the poster showing
    else v.pause();
  }, [inView]);
  return (
    <div className="h-full w-full overflow-hidden rounded-2xl bg-black-100">
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="h-full w-full object-cover"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22d3ee] shadow-[0_0_6px_#22d3ee]" />
        Live preview
      </span>
    </div>
  );
};

const ProjectCard: React.FC<{ index: number } & TProject> = ({
  index,
  name,
  description,
  tags,
  image,
  preview,
  video,
  url,
}) => {
  const touch = useMediaQuery(TOUCH_QUERY);
  const language = usePortfolioLanguage();
  const translatedDescription = translatePortfolioText(description, language);
  const emphasisPhrases = [
    "Designed by me, developed from scratch by me, from concept to final implementation.",
    "Designed and developed from scratch by me",
    "Designed by me",
  ].map((phrase) => translatePortfolioText(phrase, language));
  const emphasisPattern = new RegExp(
    `(${[
      "Designed by me, developed from scratch by me, from concept to final implementation\\.",
      "Designed and developed from scratch by me",
      "Designed by me",
      ...emphasisPhrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    ].join("|")})`
  );
  return (
    // A short stagger: with 0.5 s per card the last card only arrived ~4 s after the section appeared.
    <motion.div variants={fadeIn("up", "spring", index * 0.15, 0.75)} className="h-full">
      <Tilt
        className="h-full"
        glareEnable={!touch}
        tiltEnable={!touch}
        tiltMaxAngleX={30}
        tiltMaxAngleY={30}
        glareColor="#aaa6c3"
      >
        <div className="bg-tertiary h-full w-full rounded-2xl border border-white/10 p-5 transition-colors duration-300 hover:border-[#915eff]/60">
          <div className="group/preview relative h-[230px] w-full">
            {video ? (
              <SiteVideo src={video} poster={image} label={`${name} website, screen recording`} />
            ) : preview ? (
              <SitePreview src={preview} alt={name} />
            ) : (
              <img
                src={image}
                alt={name}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-2xl object-cover"
              />
            )}
            {/* The link covers the picture; the round icon is only a visual hint. */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit the ${name} website`}
              className="card-img_hover absolute inset-0 m-3 flex justify-end"
            >
              <div className="black-gradient flex h-10 w-10 cursor-pointer items-center justify-center rounded-full">
                <img
                  src={ViewMyweb}
                  alt=""
                  className="h-1/2 w-1/2 object-contain"
                />
              </div>
            </a>
          </div>
          <div className="mt-5">
            <h3 className="text-[24px] font-bold text-white">{name}</h3>
            <p className="text-secondary mt-2 text-[14px]">
              {translatedDescription
                .split(emphasisPattern)
                .map((part, i) =>
                  emphasisPhrases.includes(part) ||
                  /^(Designed by me, developed from scratch by me, from concept to final implementation\.|Designed and developed from scratch by me|Designed by me)$/.test(part) ? (
                    <span
                      key={i}
                      className="font-semibold bg-gradient-to-r from-[#915eff] via-[#00c2cb] to-[#915eff] bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(145,94,255,0.6)]"
                    >
                      {part}
                    </span>
                  ) : (
                    part
                  )
              )}
            </p>
          </div>
          {/* Same chips as the QA and SEO cards, so every project card reads as one family. */}
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag.name} className="rounded-md bg-white/5 px-3 py-1 text-xs text-cyan-300 ring-1 ring-white/10">
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

/** "01 QA Automation"-style title for each group of projects. */
const GroupTitle = ({ id, number, title, className = "" }: { id: string; number: string; title: string; className?: string }) => (
  // scroll-mt keeps the title clear of the fixed navbar when a link jumps here.
  <h3 id={id} className={`flex scroll-mt-28 items-center gap-4 text-[24px] font-bold text-white ${className}`}>
    <span className="bg-gradient-to-br from-[#915eff] to-[#22d3ee] bg-clip-text text-[40px] font-black leading-none text-transparent">
      {number}
    </span>
    {title}
    <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-[#915eff]/60 to-transparent" />
  </h3>
);

const Works = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <GroupTitle id="projects-qa" number="01" title="QA Automation" className="mt-10" />
      {/* Grids instead of wrapping rows: no lonely card with an empty gap beside it.
          grid-cols-1 (minmax(0, 1fr)) keeps the one-line demo text from widening a card past a phone screen. */}
      {/* Two QA projects: two columns, so no empty third slot on wide screens. */}
      <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2">
        {qaProjects.map((project, index) => (
          <QAProjectCard key={project.title} index={index} {...project} />
        ))}
      </div>

      <GroupTitle id="projects-ai" number="02" title="AI Automation" className="mt-16" />
      <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2">
        {aiProjects.map((project, index) => (
          <QAProjectCard key={project.title} index={index} {...project} />
        ))}
      </div>

      <GroupTitle id="projects-seo" number="03" title="SEO" className="mt-16" />
      <div className="mt-6 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
        {seoProjects.map((project, index) => (
          <QAProjectCard key={project.title} index={index} {...project} />
        ))}
      </div>

      <GroupTitle id="projects-frontend" number="04" title="Front-End Development" className="mt-16" />
      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px]"
        >
          {config.sections.works.content}
        </motion.p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
