import { BrowserRouter } from "react-router-dom"; //
import { ArrowUp } from "lucide-react";
import ReactGA from "react-ga"; // Google Analytics
import { startAnalytics } from "./utils/analytics"; // Vercel Web Analytics, real people only
import {
  About,
  Contact,
  Experience, //
  Hero,
  Navbar,
  Works,
} from "./components";
import { MotionConfig } from "framer-motion";
import { useEffect, useState } from "react";
import { config } from "./constants/config";
import { Tech } from "./components/sections/Tech";
import Education from "./components/sections/Education";
import SectionDivider from "./components/atoms/SectionDivider";
import { ScrollProgress } from "./components/layout/ScrollEffects";
import StarsCanvas from "./components/canvas/Stars";

const App = () => {
  const tracking_id = "G-X5S7FXJPC0";
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    ReactGA.initialize(tracking_id)
    ReactGA.pageview(window.location.pathname + window.location.search); // this is for google analytics
    startAnalytics(); // Vercel Web Analytics, without bots, test robots or your own visits
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  useEffect(() => {
    const updateScrollTopVisibility = () => setShowScrollTop(window.scrollY > 400);
    updateScrollTopVisibility();
    window.addEventListener("scroll", updateScrollTopVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollTopVisibility);
  }, []);

  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
      <div className="bg-primary relative z-0 overflow-clip">
      <StarsCanvas />
      <ScrollProgress />
        <div
          className="bg-hero-pattern bg-cover bg-center bg-no-repeat bg-primary/50 bg-blend-multiply lg:bg-transparent lg:bg-blend-normal"
        >
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech/>
        <Works />
        <SectionDivider />
        <Education />
        <Contact />
      </div>
      {showScrollTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-[#7c3aed] text-white shadow-lg shadow-[#915eff]/40 transition hover:-translate-y-1 hover:bg-[#6d28d9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:bottom-7 sm:right-7"
        >
          <ArrowUp aria-hidden="true" className="h-5 w-5 text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.7)]" strokeWidth={2.75} />
        </button>
      )}
      </MotionConfig>
    </BrowserRouter>
  );
};

export default App;
