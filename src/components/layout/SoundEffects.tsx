import { useEffect, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";

import { isSoundRunning, setSoundEnabled, tap, unlock, useSoundEnabled, useSoundReady } from "../../utils/sound";

/** What counts as "clickable" for the click sound. */
const CLICKABLE = "a, button, label, summary, [role='button'], input, select, textarea";

/**
 * Wires the sound effects to the page and shows the small mute button in the bottom-left corner.
 * Kept deliberately sparse: a click sound on buttons and links, and one soft tone when a new
 * section arrives. Scrolling itself makes no sound.
 */
const SoundEffects = () => {
  const on = useSoundEnabled();
  const ready = useSoundReady();
  // Was the sound already playing when this click or tap STARTED (finger or button down, key down)?
  // The same click also starts the sound, so by the time the button reacts it is always "playing":
  // without this, the first click on the button muted the sound instead of turning it on.
  const playingAtStart = useRef(false);

  useEffect(() => {
    // The audio engine may only start inside a real gesture. With a mouse that is the button going
    // down; on a touch screen it is the finger coming UP (finger-down does not count, because it may
    // be the start of a scroll). So: mouse clicks sound on pointerdown, finger taps on pointerup.
    // A finger that scrolls gets "pointercancel" instead of "pointerup", so scrolling stays silent.
    const onGesture = (e: Event) => {
      // Every click or tap begins with pointerdown, every key press with keydown.
      if (e.type === "pointerdown" || e.type === "keydown") playingAtStart.current = isSoundRunning();
      unlock();
      if (!(e instanceof PointerEvent)) return;
      const isMouse = e.pointerType === "mouse";
      const soundNow = isMouse ? e.type === "pointerdown" : e.type === "pointerup";
      const target = e.target as Element | null;
      if (soundNow && target?.closest?.(CLICKABLE)) tap();
    };
    // Every kind of tap and click: each browser accepts a different one to allow sound (Chrome
    // accepts the button going down; Safari, iPhones and Firefox only the full click or the finger
    // coming up). Until the sound is allowed, each of these tries again.
    const GESTURES = ["pointerdown", "pointerup", "mousedown", "click", "touchstart", "touchend", "keydown"];
    GESTURES.forEach((type) => document.addEventListener(type, onGesture, true));

    // (The section sound is played by the portal rings themselves: see WarpPortal.)

    return () => {
      GESTURES.forEach((type) => document.removeEventListener(type, onGesture, true));
    };
  }, []);

  // Browsers keep every page silent until the visitor clicks, taps or presses a key once
  // (scrolling does not count). Until then a small hint says so, next to the button.
  const waiting = on && !ready;

  return (
    <div className="fixed bottom-4 left-2 z-40 flex items-center gap-2 sm:bottom-8 sm:left-8">
      {/* After every page load (also a refresh) the browser mutes the page again until the visitor
          taps once. A soft pulse around the button draws the eye to the hint until then. */}
      {waiting && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-1/2 h-10 w-10 -translate-y-1/2 animate-ping rounded-full bg-[#7c3aed]/60 motion-reduce:animate-none sm:h-12 sm:w-12"
        />
      )}
      <button
        type="button"
        // If the sound was not playing when this click started, the click only wakes it up (it must not mute it).
        onClick={() => (on && !playingAtStart.current ? unlock() : setSoundEnabled(!on))}
        aria-pressed={on}
        aria-label={on ? "Mute sound effects" : "Turn on sound effects"}
        title={on ? "Mute sound effects" : "Turn on sound effects"}
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#120e2e]/85 text-white ring-1 ring-white/20 transition hover:bg-[#7c3aed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12 sm:backdrop-blur-sm"
      >
        {on ? (
          <Volume2 aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.2} />
        ) : (
          <VolumeX aria-hidden="true" className="h-5 w-5 text-slate-400 sm:h-6 sm:w-6" strokeWidth={2.2} />
        )}
      </button>
      {waiting && (
        <span
          aria-hidden="true"
          className="pointer-events-none whitespace-nowrap rounded-full bg-[#120e2e]/90 px-3 py-1.5 text-[12px] font-semibold text-white ring-1 ring-[#7c3aed]/70"
        >
          <span className="sm:hidden">Tap anywhere for sound</span>
          <span className="hidden sm:inline">Click anywhere for sound</span>
        </span>
      )}
    </div>
  );
};

export default SoundEffects;
