import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { CircleAlert, CircleCheck } from "lucide-react";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import MessageSent from "../atoms/MessageSent";
import { DESKTOP_3D_QUERY, useMediaQuery } from "../../utils/useMediaQuery";
const Earthcanvas = lazy(() => import("../canvas/Earth"));
import github from "../../assets/github.png"
import linckedin from "../../assets/in.png"

const INITIAL_STATE = Object.fromEntries(
  Object.keys(config.contact.form).map((input) => [input, ""])
);

/**
 * Web3Forms delivers the message straight to my inbox (free, no server needed). Its access key comes
 * from VITE_WEB3FORMS_KEY (.env locally, Environment Variables on Vercel). It is safe in the browser:
 * it can only send messages to my own address.
 */
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

const sendWithWeb3Forms = async (name: string, email: string, message: string) => {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `New message from ${name} (portfolio)`,
      from_name: "Portfolio contact form",
      name,
      email,
      message,
    }),
  });
  const result = (await response.json()) as { success?: boolean };
  if (!response.ok || !result.success) throw new Error("Message not sent");
};

/**
 * Without a Web3Forms key (or if it fails): after "Send", a link opens the visitor's own email app with my address,
 * a subject and their message already filled in (a `mailto:` link). They just press Send there.
 */
const buildMailtoLink = (name: string, email: string, message: string): string => {
  const subject = `New message from ${name} (portfolio)`;
  const body = `${message}\n\n${name}\n${email}`;
  return `mailto:${config.html.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/** Feedback shown under the "Send" button (instead of a browser pop-up). */
const CONTACT_MESSAGES = {
  missingFields: "Please fill in all the fields before submitting.",
  sent: "Thank you! Your message has been sent.",
  ready: "Thank you! Your message is ready.",
  sendFailed: "Sorry, the message could not be sent right now.",
  openEmailApp: "Send it from your email app instead.",
};

type TFormStatus =
  | { type: "sent"; firstName: string }
  | { type: "ready"; firstName: string; mailtoLink: string }
  | { type: "error"; text: string; mailtoLink?: string }
  | null;

const FormMessage = ({ type, text, children }: { type: "success" | "error"; text: string; children?: React.ReactNode }) => {
  const Icon = type === "success" ? CircleCheck : CircleAlert;
  const colors =
    type === "success"
      ? "border-green-500/40 bg-green-500/10 text-green-300"
      : "border-red-500/40 bg-red-500/10 text-red-300";
  return (
    <p className={`mt-4 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${colors}`}>
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <span>
        {text}
        {children}
      </span>
    </p>
  );
};

const Contact = () => {
  const formRef = useRef<React.LegacyRef<HTMLFormElement> | undefined>();
  const [form, setForm] = useState(INITIAL_STATE);
  const [status, setStatus] = useState<TFormStatus>(null);
  const [sending, setSending] = useState(false);
  // After a successful "Send" the card flips over to the celebration side.
  const flipped = status?.type === "sent" || status?.type === "ready";
  const messagesRef = useRef<HTMLDivElement>(null);
  const show3D = useMediaQuery(DESKTOP_3D_QUERY);

  // On phones the message can appear below the bottom of the screen: bring it into view.
  useEffect(() => {
    if (status?.type !== "error") return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    messagesRef.current?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }, [status]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | undefined
  ) => {
    if (e === undefined) return;
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setStatus(null); // the old message no longer applies once the visitor edits the form
  };

  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement> | undefined) => {
    if (e === undefined) return;
    e.preventDefault();
    if (sending) return;

    const isFormFilled = Object.values(form).every(value => value.trim() !== "");
    if (!isFormFilled) {
      setStatus({ type: "error", text: CONTACT_MESSAGES.missingFields });
      return;
    }

    const mailtoLink = buildMailtoLink(form.name, form.email, form.message);
    const firstName = form.name.trim().split(/\s+/)[0];

    if (!WEB3FORMS_KEY) {
      setStatus({ type: "ready", firstName, mailtoLink });
      setForm(INITIAL_STATE);
      return;
    }

    setSending(true);
    try {
      await sendWithWeb3Forms(form.name, form.email, form.message);
      setStatus({ type: "sent", firstName });
      setForm(INITIAL_STATE);
    } catch {
      setStatus({ type: "error", text: CONTACT_MESSAGES.sendFailed, mailtoLink });
    } finally {
      setSending(false);
    }
  };

  const writeAnother = () => {
    setStatus(null);
    setTimeout(() => formRef.current && (formRef.current as unknown as HTMLFormElement).querySelector("input")?.focus(), 700);
  };

  return (
    <>
    <div
      className="flex flex-col-reverse gap-10 overflow-hidden xl:flex-row"
    >
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="flex-[0.75] [perspective:1600px]">
      {/* The celebration is short and only follows the visitor's own click, so it always plays. */}
      <MotionConfig reducedMotion="never">
      <motion.div
        className="relative h-full [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 60, damping: 13 }}
      >
      {/* Front: the form. Hidden from keyboard and screen readers while the card shows its back. */}
      <div
        aria-hidden={flipped}
        {...(flipped ? { inert: "" } : {})}
        className="bg-black-100 h-full rounded-2xl border border-white/10 p-5 [backface-visibility:hidden] sm:p-8"
      >
        <Header useMotion={false} {...config.contact} />

        <form
          // @ts-expect-error
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-6 sm:mt-12 sm:gap-8"
        >
          {Object.keys(config.contact.form).map((input) => {
            const { span, placeholder } =
              config.contact.form[input as keyof typeof config.contact.form];
            const Component = input === "message" ? "textarea" : "input";

            return (
              <label key={input} className="flex flex-col">
                <span className="mb-4 font-medium text-white">{span}</span>
                <Component
                  type={input === "email" ? "email" : "text"}
                  name={input}
                  value={form[`${input}`]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  className="bg-tertiary placeholder:text-secondary rounded-lg border-none px-4 py-3 font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-[#915eff] sm:px-6 sm:py-4"
                  {...(input === "message" && { rows: 7 })}
                />
              </label>
            );
          })}
          <div className="flex flex-col items-start">
            <button
              type="submit"
              disabled={sending}
              aria-busy={sending}
              className="w-fit disabled:cursor-wait disabled:opacity-70 rounded-xl bg-[#7c3aed] px-8 py-3 font-bold text-white shadow-md shadow-[#7c3aed]/30 transition-colors hover:bg-[#6d28d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {sending ? "Sending…" : "Send"}
            </button>
            {/* Live regions stay in the page so screen readers announce new messages. */}
            <div ref={messagesRef} className="w-full scroll-mb-6">
              <div role="alert">
                {status?.type === "error" && (
                  <FormMessage type="error" text={status.text}>
                    {status.mailtoLink && (
                      <>
                        {" "}
                        <a href={status.mailtoLink} className="underline">
                          {CONTACT_MESSAGES.openEmailApp}
                        </a>
                      </>
                    )}
                  </FormMessage>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Back: the 3D "message sent" celebration. */}
      <div
        aria-hidden={!flipped}
        className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"
      >
        {flipped && (
          <MessageSent
            kind={status.type}
            firstName={status.firstName}
            mailtoLink={status.type === "ready" ? status.mailtoLink : undefined}
            onReset={writeAnother}
          />
        )}
      </div>
      </motion.div>
      </MotionConfig>

      {/* Announced to screen readers when the card flips. */}
      <div role="status" className="sr-only">
        {status?.type === "sent" && CONTACT_MESSAGES.sent}
        {status?.type === "ready" && CONTACT_MESSAGES.ready}
      </div>
      </motion.div>

      {/* The 3D earth (6 MB) is for bigger screens only; phones go straight to the form. */}
      {show3D && (
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className="h-[550px] xl:h-auto xl:flex-1"
        >
          <Suspense fallback={null}>
            <Earthcanvas />
          </Suspense>
        </motion.div>
      )}

    </div>
    <br></br>
    <div className="flex w-[100%] items-center justify-center mt-10 gap-x-4">
      <a href={config.social.github} target="_blank" rel="noopener noreferrer">
        <img src={github} alt="GitHub" className="w-10 h-10" />
      </a>
      <a href={config.social.linkedin} target="_blank" rel="noopener noreferrer">
        <img src={linckedin} alt="LinkedIn" className="w-10 h-10" />
      </a>
    </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
