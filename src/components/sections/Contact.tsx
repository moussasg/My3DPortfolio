import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon, YouTubeIcon } from "../atoms/BrandIcons";
import { getCvRole, useCvRole } from "../../utils/cvRole";
import CvRoleSelector from "../atoms/CvRoleSelector";
import { DESKTOP_3D_QUERY, useMediaQuery } from "../../utils/useMediaQuery";
import { translatePortfolioText, usePortfolioLanguage } from "../../utils/translator";
const Earthcanvas = lazy(() => import("../canvas/Earth"));
import github from "../../assets/github.png";
import linckedin from "../../assets/in.png";

/**
 * Direct contact instead of a form (a form needs a mail service to really send anything).
 * The visitor picks what it is about; WhatsApp and email then open with the message already
 * written, so they only press send. Job messages include a CV request for the role picked in the hero.
 */
type TTopic = "job" | "project";

/** The ready-written message (WhatsApp and email body) and the email subject for each topic. */
const draft = (topic: TTopic, role: string, language: "en" | "ar" | "fr") => {
  const translatedRole = translatePortfolioText(role, language);
  if (language === "ar") {
    switch (topic) {
      case "job":
        return { subject: "فرصة عمل", text: `مرحباً موسى، اطلعت على معرض أعمالك ولدي فرصة عمل أود مناقشتها معك. هل يمكنك إرسال سيرتك الذاتية في مجال ${translatedRole}؟` };
      case "project":
        return { subject: "استفسار عن مشروع", text: "مرحباً موسى، اطلعت على معرض أعمالك ولدي مشروع أود الاستعانة بك فيه." };
      default:
        return { subject: "استفسار عن مشروع", text: "مرحباً موسى، اطلعت على معرض أعمالك ولدي مشروع أود الاستعانة بك فيه." };
    }
  }
  if (language === "fr") {
    switch (topic) {
      case "job":
        return { subject: "Opportunité d’emploi", text: `Bonjour Moussa, j’ai consulté votre portfolio et j’ai une opportunité professionnelle à vous proposer. Pourriez-vous m’envoyer votre CV de ${translatedRole} ?` };
      case "project":
        return { subject: "Demande de projet", text: "Bonjour Moussa, j’ai consulté votre portfolio et j’aimerais faire appel à votre aide pour un projet." };
      default:
        return { subject: "Demande de projet", text: "Bonjour Moussa, j’ai consulté votre portfolio et j’aimerais faire appel à votre aide pour un projet." };
    }
  }
  switch (topic) {
    case "job":
      return { subject: "Job opportunity", text: `Hi Moussa, I saw your portfolio and I have a job opportunity to discuss with you. Could you send me your ${role} CV?` };
    case "project":
      return { subject: "Project inquiry", text: "Hi Moussa, I saw your portfolio and I have a project I would like your help with." };
    default:
      return { subject: "Project inquiry", text: "Hi Moussa, I saw your portfolio and I have a project I would like your help with." };
  }
};

/** "213553283176" -> "+213 553 28 31 76" */
const prettyPhone = (n: string) => `+${n.slice(0, 3)} ${n.slice(3, 6)} ${n.slice(6, 8)} ${n.slice(8, 10)} ${n.slice(10)}`;

const Contact = () => {
  const [topic, setTopic] = useState<TTopic>("job");
  const [copied, setCopied] = useState(false);
  const roleId = useCvRole(); // shared with the hero's CV picker
  const role = getCvRole(roleId).role;
  const language = usePortfolioLanguage();
  const show3D = useMediaQuery(DESKTOP_3D_QUERY);

  // "Request CV" in the hero lands here: show the job message with the selected role's CV request.
  useEffect(() => {
    const onHash = () => window.location.hash === "#contact" && setTopic("job");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const { subject, text } = draft(topic, role, language);
  const whatsappHref = `https://wa.me/${config.social.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailHref = `mailto:${config.html.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

  // For visitors with no email app: copy the address instead.
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(config.html.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused: the address is shown on the button anyway */
    }
  };

  return (
    <>
      <div className="flex flex-col-reverse gap-10 overflow-hidden xl:flex-row">
        <motion.div
          variants={slideIn("left", "tween", 0.2, 1)}
          className="bg-black-100 flex-[0.75] rounded-2xl border border-white/10 p-5 sm:p-8 xl:flex-1"
        >
          <Header useMotion={false} {...config.contact} />
          <p className="text-secondary mt-4 max-w-xl text-[16px] leading-relaxed">
            {translatePortfolioText("Choose Client or Company / recruiter to prepare your message.", language)}
          </p>

          {/* Choose a client or company path before preparing the message. */}
          <div role="group" aria-labelledby="contact-topic" className="mt-8">
            <p id="contact-topic" className="mb-3 font-medium text-white">
              {translatePortfolioText("Who are you?", language)}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <section
                data-contact-audience="client"
                onClick={() => setTopic("project")}
                className={`rounded-xl border p-3 transition-colors ${
                  topic === "project"
                    ? "border-[#22d3ee]/60 bg-[#22d3ee]/[0.08]"
                    : "border-white/10 bg-white/[0.03]"
                } cursor-pointer`}
              >
                <button
                  type="button"
                  aria-pressed={topic === "project"}
                  onClick={() => setTopic("project")}
                  className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex items-center gap-2 text-[15px] font-bold text-white">
                    <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22d3ee]/15 text-[12px] text-[#67e8f9]">1</span>
                    {translatePortfolioText("Client", language)}
                  </span>
                  <span className="mt-2 block text-[13px] leading-relaxed text-secondary">
                    {translatePortfolioText("Explore my projects or contact me.", language)}
                  </span>
                </button>
              </section>

              <section
                data-contact-audience="company"
                onClick={() => setTopic("job")}
                className={`rounded-xl border p-3 transition-colors ${
                  topic === "job"
                    ? "border-[#915eff]/60 bg-[#915eff]/[0.08]"
                    : "border-white/10 bg-white/[0.03]"
                } cursor-pointer`}
              >
                <button
                  type="button"
                  aria-pressed={topic === "job"}
                  onClick={() => setTopic("job")}
                  className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="flex items-center gap-2 text-[15px] font-bold text-white">
                    <span aria-hidden="true" className="flex h-6 w-6 items-center justify-center rounded-full bg-[#915eff]/20 text-[12px] text-[#c4b5fd]">2</span>
                    {translatePortfolioText("Company / recruiter", language)}
                  </span>
                </button>
                <div className="mt-3">
                  <CvRoleSelector context="contact" onRoleSelect={() => setTopic("job")} />
                </div>
              </section>
            </div>
          </div>

          {/* The message they will send, so nothing is a surprise. */}
          <figure className="mt-6 rounded-xl border border-white/10 bg-tertiary/60 p-4">
            <figcaption className="text-secondary mb-1 text-[13px] font-medium">Your message</figcaption>
            <blockquote aria-live="polite" className="text-[15px] leading-relaxed text-white">
              “{text}”
            </blockquote>
          </figure>

          {/* 3. Send it: WhatsApp first (fastest), then email, then LinkedIn. */}
          <div className="mt-6 grid gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl bg-[#25d366] px-4 py-3 text-[#06301a] shadow-lg shadow-[#25d366]/25 transition hover:-translate-y-0.5 hover:bg-[#3ee07b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hover:translate-y-0"
            >
              <WhatsAppIcon className="h-7 w-7 shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="text-[17px] font-bold">Send on WhatsApp</span>
                <span className="text-[13px] font-semibold">{prettyPhone(config.social.whatsapp)}</span>
              </span>
            </a>

            <div className="flex overflow-hidden rounded-xl border border-white/15 bg-white/5">
              <a
                href={mailHref}
                className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-white transition-colors hover:bg-[#7c3aed] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                <Mail aria-hidden="true" className="h-6 w-6 shrink-0" />
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="text-[16px] font-bold">Send by email</span>
                  <span className="text-secondary truncate text-[13px]">{config.html.email}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email address copied" : "Copy email address"}
                title="Copy email address"
                className="flex w-12 shrink-0 items-center justify-center border-l border-white/15 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                {copied ? <Check aria-hidden="true" className="h-5 w-5 text-[#25d366]" /> : <Copy aria-hidden="true" className="h-5 w-5" />}
              </button>
            </div>

            <a
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white transition-colors hover:bg-[#0a66c2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img src={linckedin} alt="" className="h-6 w-6 shrink-0" />
              <span className="flex flex-col leading-tight">
                <span className="text-[16px] font-bold">Message on LinkedIn</span>
                <span className="text-secondary text-[13px]">Connect and send a note</span>
              </span>
            </a>
          </div>
          <p role="status" className="sr-only">
            {copied && "Email address copied"}
          </p>
        </motion.div>

        {/* The 3D earth (6 MB) is for bigger screens only. */}
        {show3D && (
          <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="h-[550px] xl:h-auto xl:flex-1">
            <Suspense fallback={null}>
              <Earthcanvas />
            </Suspense>
          </motion.div>
        )}
      </div>

      {/* Find me elsewhere: GitHub, LinkedIn, Facebook, TikTok, Instagram and YouTube. */}
      <ul data-no-scroll-3d="true" className="mt-14 flex list-none items-center justify-center gap-x-4">
        <li>
          <a href={config.social.github} target="_blank" rel="noopener noreferrer" className="block transition hover:-translate-y-0.5">
            <img src={github} alt="GitHub" className="h-10 w-10" />
          </a>
        </li>
        <li>
          <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer" className="block transition hover:-translate-y-0.5">
            <img src={linckedin} alt="LinkedIn" className="h-10 w-10" />
          </a>
        </li>
        <li>
          <a
            href={config.social.facebook}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1877f2] text-white transition hover:-translate-y-0.5"
          >
            <FacebookIcon className="h-6 w-6" />
          </a>
        </li>
        <li>
          <a
            href={config.social.tiktok}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="TikTok"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white ring-1 ring-white/20 transition hover:-translate-y-0.5"
          >
            <TikTokIcon className="h-5 w-5 [filter:drop-shadow(-1.5px_-1px_0_#25f4ee)_drop-shadow(1.5px_1px_0_#fe2c55)]" />
          </a>
        </li>
        <li>
          <a
            href={config.social.instagram}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)] text-white transition hover:-translate-y-0.5"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>
        </li>
        <li>
          <a
            href={config.social.youtube}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label="YouTube"
            className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:bg-white/10 hover:ring-[#ff0000]"
          >
            <YouTubeIcon className="h-6 w-6 transition-colors group-hover:text-[#ff0000]" />
          </a>
        </li>
      </ul>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
