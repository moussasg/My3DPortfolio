import { BrowserRouter } from "react-router-dom"; //
import { ArrowUp } from "lucide-react";
import ReactGA from "react-ga" // this is for google analytics
import { startAnalytics } from "./utils/analytics"; // Vercel Web Analytics, real people only
import {
  About,
  Contact,
  Experience, //
  Hero,
  Navbar,
  Works,
} from "./components";
import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { config } from "./constants/config";
import { Tech } from "./components/sections/Tech";
import Education from "./components/sections/Education";
import SectionDivider from "./components/atoms/SectionDivider";
import { ScrollBackground, ScrollProgress } from "./components/layout/ScrollEffects";
import { WarpPortal } from "./components/layout/WarpPortal";
import SoundEffects from "./components/layout/SoundEffects";
import { hushWhileJumping } from "./utils/sound";
import { DESKTOP_3D_QUERY, useMediaQuery } from "./utils/useMediaQuery";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The stars behind Contact are at the bottom of the page: their code loads on its own.
const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

/** The "To Top" button appears once the visitor has scrolled this far (px). */
const SCROLL_TOP_THRESHOLD = 800;

const App = () => {
  const tracking_id = "G-X5S7FXJPC0";
  const [showScrollTop, setShowScrollTop] = useState(false);
  const show3D = useMediaQuery(DESKTOP_3D_QUERY);
  useEffect(() => {
    ReactGA.initialize(tracking_id)
    ReactGA.pageview(window.location.pathname + window.location.search); // this is for google analytics
    startAnalytics(); // Vercel Web Analytics, without bots, test robots or your own visits
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
    const onScroll = () => setShowScrollTop(window.scrollY > SCROLL_TOP_THRESHOLD);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // No circle sounds on the way up: only the visitor's own scrolling has sound.
  const scrollToTop = () => {
    hushWhileJumping();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <BrowserRouter>
      {/* Visitors who ask their OS to reduce motion get no sliding, bouncing or looping animations. */}
      <MotionConfig reducedMotion="user">
      {/* overflow-clip: blocks tilted by the 3D scroll effect must not make the page taller than its
          content (they left an empty strip under Contact). Unlike overflow-hidden, it keeps the page scrolling normally. */}
      <div className="bg-primary relative z-0 overflow-clip">
      <ScrollProgress />
      {/* 3D shapes behind every section; the camera travels through them as the page scrolls. */}
      <ScrollBackground />
      {/* Signature transition: glowing rings and light streaks fly at you between sections. */}
      <WarpPortal />
      {/* The section circle sound while the visitor scrolls (after the first click), with a fixed mute button. */}
      <SoundEffects />
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="To Top"
          title="Back to top"
          className="group fixed bottom-16 right-2 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#7c3aed] text-white shadow-lg shadow-[#915eff]/40 ring-1 ring-white/20 transition hover:-translate-y-1 hover:bg-[#915eff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-8 sm:right-8 sm:h-12 sm:w-12"
        >
          <ArrowUp aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 sm:h-6 sm:w-6" />
        </button>
      )}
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
        <div className="relative z-0">
          <Contact />
          {show3D && (
            <Suspense fallback={null}>
              <StarsCanvas />
            </Suspense>
          )}
        </div>
      </div>
      </MotionConfig>
    </BrowserRouter>
  );
};

export default App;
