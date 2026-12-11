import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";

const ExperienceCard: React.FC<TExperience> = (experience) => {
  return (
    <VerticalTimelineElement
      // Same surface as every other card: deep purple, a faint border and a violet accent underneath.
      contentStyle={{
        background: "#151030",
        color: "#fff",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "0 3px 0 #915eff",
        borderRadius: "16px",
      }}
      contentArrowStyle={{ borderRight: "7px solid #2a2350" }}
      date={experience.date}
      dateClassName="text-secondary"
      iconStyle={{ background: experience.iconBg, boxShadow: "0 0 0 4px rgba(145, 94, 255, 0.55), 0 0 24px rgba(145, 94, 255, 0.35)" }}
      icon={
        <a href={experience.link} target="_blank" rel="noopener noreferrer">
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={experience.icon}
            alt={experience.companyName}
            className="h-[85%] w-[85%] object-contain"
          />
        </div>
        </a>
      }
    >
      <div>
        <h3 className="text-[20px] sm:text-[24px] font-bold text-white">{experience.title}</h3>
        <p
          className="text-secondary text-[16px] font-semibold"
          style={{ margin: 0 }}
        >
          {experience.companyName}
        </p>
      </div>

      <ul className="ml-2 sm:ml-5 mt-5 list-disc space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 pl-1 text-[14px] leading-6 sm:text-[15px] sm:leading-7"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <Header useMotion={true} {...config.sections.experience} />
<p className="text-secondary mt-4 max-w-3xl text-[15px] leading-7 sm:text-[17px] sm:leading-[30px]">{config.sections.experience.p2}</p>
      {/* On phones, extra space on the right so the "To Top" button never covers the cards. */}
      <div className="mt-12 flex flex-col max-sm:pr-6 sm:mt-20">
        <VerticalTimeline>
          {experiences.map((experience, index) => (
            <ExperienceCard key={index} {...experience} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
