import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { TDemo } from "../../types";

/**
 * Animated "screen recordings" for the QA and SEO project cards, drawn in code (light, sharp at
 * any size, nothing to download). They play while the card is on screen and loop.
 */

const BROWSERS = ["chromium", "firefox", "webkit"];

/** A counter that ticks while the card is in view and starts over after `length` steps. */
const useTicker = (ref: React.RefObject<HTMLElement>, length: number, ms: number) => {
  const inView = useInView(ref, { amount: 0.3 });
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setStep((s) => (s + 1) % length), ms);
    return () => clearInterval(id);
  }, [inView, length, ms]);
  return step;
};

/** A browser-like window around each demo. */
const Window = ({ address, children }: { address: string; children: React.ReactNode }) => (
  <div className="flex h-full flex-col bg-[#0b0a1f] font-mono text-[11px] leading-[18px] text-slate-300">
    <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#141033] px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
      <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
      <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 truncate rounded bg-white/5 px-2 py-0.5 text-[10px] text-slate-400">{address}</span>
    </div>
    <div className="relative flex-1 overflow-hidden px-3 py-2">{children}</div>
  </div>
);

/** Playwright run: tests tick green one by one across browsers, then the summary. */
const TestRun = ({ command, tests }: { command: string; tests: string[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const total = tests.length;
  const step = useTicker(ref, total + 6, 520); // a few extra steps to hold the summary
  const done = Math.min(step, total);
  const visible = tests.slice(Math.max(0, done - 6), Math.min(done + 1, total));
  const first = Math.max(0, done - 6);
  return (
    <div ref={ref} className="h-full">
      <Window address={command}>
        <p className="text-[#a78bfa]">Running {total} tests using 3 workers</p>
        <ul className="mt-1 space-y-0.5">
          {visible.map((name, i) => {
            const index = first + i;
            const passed = index < done;
            return (
              <li key={index} className="flex items-center gap-1.5 truncate">
                {passed ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" strokeWidth={3} />
                ) : (
                  <Loader2 className="h-3 w-3 shrink-0 animate-spin text-[#22d3ee]" />
                )}
                <span className="text-slate-500">[{BROWSERS[index % 3]}]</span>
                <span className={passed ? "text-slate-200" : "text-white"}>{name}</span>
              </li>
            );
          })}
        </ul>
        <div className="absolute inset-x-3 bottom-2">
          <div className="mb-1 flex justify-between text-[10px]">
            <span className="text-emerald-400">{done} passed</span>
            <span className="text-slate-500">{done === total ? "all green ✓" : `${Math.round((done / total) * 100)}%`}</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-[#22d3ee] transition-[width] duration-500"
              style={{ width: `${(done / total) * 100}%` }}
            />
          </div>
        </div>
      </Window>
    </div>
  );
};

const APPLY_FIELDS = [
  ["Full name", "Moussa Souag"],
  ["Job title", "Software Engineer"],
  ["Experience", "3 years"],
  ["Location", "Dubai · Remote"],
];
const APPLY_LOG: [string, "submitted" | "skipped" | "needs review"][] = [
  ["QA Automation Engineer · Dubai", "submitted"],
  ["Frontend Developer · Remote", "submitted"],
  ["Senior SDET · on-site only", "skipped"],
  ["Software Engineer · Abu Dhabi", "needs review"],
  ["Playwright Engineer · Remote", "submitted"],
];
const STATUS_COLORS = {
  submitted: "bg-emerald-400/15 text-emerald-300",
  skipped: "bg-amber-400/15 text-amber-300",
  "needs review": "bg-[#915eff]/20 text-[#c4b5fd]",
};

/** AI job applications: the form fills itself in while the run log grows. */
const ApplyRun = () => {
  const ref = useRef<HTMLDivElement>(null);
  const step = useTicker(ref, 14, 600);
  return (
    <div ref={ref} className="h-full">
      <Window address="jobs.example.com/apply · Playwright MCP">
        <div className="grid h-full grid-cols-2 gap-3">
          <div className="space-y-1.5">
            {APPLY_FIELDS.map(([label, value], i) => (
              <div key={label}>
                <p className="text-[9px] uppercase tracking-wider text-slate-500">{label}</p>
                <p className="truncate rounded border border-white/10 bg-white/5 px-1.5 text-white">
                  {step > i ? value : step === i ? `${value.slice(0, 4)}▍` : " "}
                </p>
              </div>
            ))}
            <p className={`mt-1 rounded px-2 py-0.5 text-center text-[10px] font-semibold transition-colors ${step >= 4 ? "bg-[#7c3aed] text-white" : "bg-white/5 text-slate-500"}`}>
              {step >= 4 ? "Submitted ✓" : "Submit application"}
            </p>
          </div>
          <div>
            <p className="mb-1 text-[9px] uppercase tracking-wider text-slate-500">Run log</p>
            <ul className="space-y-1">
              {APPLY_LOG.slice(0, Math.max(0, step - 4)).map(([job, status]) => (
                <li key={job} className="truncate">
                  <span className={`mr-1 rounded px-1 text-[9px] ${STATUS_COLORS[status]}`}>{status}</span>
                  <span className="text-slate-300">{job}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Window>
    </div>
  );
};

const SEO_ROWS = [
  ["Gulf startups raise record funding", "Gulf startups raised record funding this year: who invested, which sectors…"],
  ["Inside Dubai's new creator economy", "How Dubai's creators turn short videos into full-time careers, in numbers…"],
  ["Football: the derby in 5 moments", "The five moments that decided the derby, from the early goal to…"],
  ["Ramadan recipes from across MENA", "Ten Ramadan recipes from Morocco to Oman, with the stories behind…"],
];

/** SEO script: each article title gets a generated meta description, and the counter climbs to 20,000+. */
const SeoRun = () => {
  const ref = useRef<HTMLDivElement>(null);
  const step = useTicker(ref, 16, 450);
  const row = Math.min(Math.floor(step / 3), SEO_ROWS.length - 1);
  const typed = Math.min(((step % 3) + 1) / 3, 1);
  const count = Math.min(Math.round((step / 12) * 20000), 20000);
  return (
    <div ref={ref} className="h-full">
      <Window address="node generate-meta.js --push">
        {/* pr-12 keeps the counter clear of the card's round lock/play badge in the top-right corner. */}
        <div className="mb-1.5 flex items-end justify-between pr-12">
          <span className="text-[10px] text-slate-500">entries pushed live</span>
          <span className="bg-gradient-to-r from-emerald-300 to-[#22d3ee] bg-clip-text font-sans text-[22px] font-black leading-none text-transparent">
            {count.toLocaleString("en-US")}
            {count >= 20000 ? "+" : ""}
          </span>
        </div>
        <ul className="space-y-1.5">
          {SEO_ROWS.slice(Math.max(0, row - 2), row + 1).map(([title, meta], i, list) => {
            const current = i === list.length - 1;
            return (
              <li key={title} className="rounded border border-white/10 bg-white/[0.03] px-2 py-1">
                <p className="truncate text-white">
                  <span className="text-[#a78bfa]">title</span> {title}
                </p>
                <p className="truncate text-slate-400">
                  <span className="text-[#22d3ee]">meta</span>{" "}
                  {current ? `${meta.slice(0, Math.round(meta.length * typed))}▍` : meta}
                </p>
              </li>
            );
          })}
        </ul>
      </Window>
    </div>
  );
};

const LiveDemo = ({ demo, label }: { demo: TDemo; label: string }) => (
  // One image for assistive technology; the moving text inside is decoration.
  <div role="img" aria-label={label} className="h-full w-full">
    <div aria-hidden="true" className="h-full w-full">
      {demo.kind === "tests" && <TestRun command={demo.command} tests={demo.tests} />}
      {demo.kind === "apply" && <ApplyRun />}
      {demo.kind === "seo" && <SeoRun />}
    </div>
  </div>
);

export default LiveDemo;
