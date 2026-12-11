import { motion } from "framer-motion";
import { skillGroups, technologies } from "../../constants";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { sectionReveal } from "../../utils/motion";

export const Tech = () => {
  return (
    <motion.section
      id="skills"
      initial="hidden"
      whileInView="show"
      variants={sectionReveal}
      viewport={{ once: true, amount: "some", margin: "0px 0px -10% 0px" }}
      className="sm:px-16 px-2 sm:py-16 py-10 relative z-0 mx-auto max-w-7xl"
    >
      <Header p="What I work with" h2={config.sections.skills.h2} />
      <br />
      {/* Each logo pops up in 3D, one after the other, then floats on hover. */}
      <div className="grid grid-cols-3 gap-x-3 gap-y-6 [perspective:900px] xs:grid-cols-4 sm:flex sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10">
        {technologies.map((technology, index) => (
          <motion.div
            className="group flex flex-col items-center gap-2 sm:w-28"
            key={technology.name}
            initial={{ opacity: 0, rotateY: 90, scale: 0.6 }}
            whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", damping: 14, stiffness: 120, delay: (index % 8) * 0.05 }}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl sm:h-20 sm:w-20 bg-white/5 ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-2 group-hover:rotate-6 group-hover:bg-[#915eff]/15 group-hover:shadow-[0_12px_30px_-8px_rgba(145,94,255,0.7)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0">
              <img src={technology.icon} alt="" className="h-11 w-11 object-contain sm:h-14 sm:w-14" />
            </div>
            {/* The name sits under its logo, so it is clear which logo it belongs to. */}
            <p className="text-center text-[12px] leading-tight sm:text-sm">{technology.name}</p>
          </motion.div>
        ))}
      </div>

      {/* The same skill groups as in the CV */}
      <dl className="mt-10 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-tertiary rounded-2xl border border-white/10 p-5">
            <dt className="mb-2 font-bold text-white">{group.title}</dt>
            <dd className="text-secondary text-[15px] leading-6">{group.skills}</dd>
          </div>
        ))}
      </dl>
    </motion.section>
  );
};
