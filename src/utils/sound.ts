import { useSyncExternalStore } from "react";

/**
 * The page's only sound, generated in code with the Web Audio API (no audio files, no music):
 * arrive(), one short tone when a section circle appears while the visitor scrolls.
 * Clicks and taps make no sound, and neither do jumps made by a link or button (see hushWhileJumping).
 *
 * Browsers only allow sound after the visitor has clicked, tapped or pressed a key once, so the
 * audio engine starts at that first gesture. The visitor can mute it; the choice is remembered.
 */

// "-v2": forgets the "off" that an older version saved by mistake (its first click on the
// sound button muted the sound instead of starting it).
const STORAGE_KEY = "sound-effects-v2";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;

// ---- On / off (remembered between visits) -------------------------------------------------------

const readEnabled = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true; // storage blocked (private mode...): sounds on, just not remembered
  }
};
let enabled = readEnabled();
const listeners = new Set<() => void>();

export const setSoundEnabled = (on: boolean) => {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {
    /* not remembered, still applied */
  }
  if (on) unlock();
  listeners.forEach((listener) => listener());
};

export const useSoundEnabled = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => enabled
  );

// ---- Audio engine -------------------------------------------------------------------------------

/** Starts (or wakes up) the audio engine. Must run inside a click, tap or key press. */
export const unlock = () => {
  if (!enabled) return;
  if (!ctx || ctx.state === "closed") {
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0.35; // quiet overall: sounds should be felt more than heard
    master.connect(ctx.destination);

    // A short burst of white noise, reused by the clicks.
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    // Tell the page when the browser lets the engine run (or stops it), for the "click for sound" hint.
    ctx.onstatechange = () => listeners.forEach((listener) => listener());
  }
  // Not allowed to play yet (or "interrupted": iPhones after a call or a trip to the home screen).
  if (ctx.state !== "running") {
    // iPhones (Safari) only unlock when a sound really starts inside the tap: one silent sample does it.
    const silent = ctx.createBufferSource();
    silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
    silent.connect(ctx.destination);
    silent.start(0);
    ctx.resume().catch(() => {}); // refused (not a real gesture): the next tap or click tries again
  }
};

/** Is the audio engine allowed to play right now? */
export const isSoundRunning = () => ctx?.state === "running";

/** True once the browser lets the sounds play (after the visitor's first click, tap or key press). */
export const useSoundReady = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    isSoundRunning
  );

/**
 * Runs `play` now if the engine is running, or right after it wakes up. On phones the engine is
 * still waking up during the first tap, and that tap used to make no sound at all.
 */
let latest = 0; // number of the newest sound that waits for the engine to wake up
const whenRunning = (play: (ac: AudioContext) => void) => {
  if (!enabled || !ctx || !master) return;
  if (ctx.state === "running") return play(ctx);
  const ac = ctx;
  const askedAt = performance.now();
  const me = ++latest;
  ac.resume()
    // Phones can take a few hundred ms to wake the engine up, so we wait up to 1 s. Longer means the
    // browser was blocking sound until a click: then only the newest sound may play, never a pile.
    .then(() => ac.state === "running" && me === latest && performance.now() - askedAt < 1000 && play(ac))
    .catch(() => {}); // the browser said no: stay silent
};

// Phones pause the sound when the screen turns off or the visitor switches apps. Wake it up again
// when they come back (allowed once they have tapped the page before; otherwise the next tap does it).
if (typeof document !== "undefined") {
  const wake = () => {
    if (enabled && ctx && document.visibilityState === "visible" && ctx.state !== "running") {
      ctx.resume().catch(() => {});
    }
  };
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("pageshow", wake);
  window.addEventListener("focus", wake);
}

let hushed = false;
let stopHush: (() => void) | null = null;

/**
 * Sound only when the visitor scrolls THEMSELVES. A link or button that moves the page ("Request CV",
 * "View Projects", the menu, "back to top") slides it past section circles: those stay silent.
 * The silence lasts until the page stops moving (no scroll for 250 ms), ends at once if the visitor
 * takes over (wheel, finger or key), and lasts 5 seconds at most, whatever happens.
 */
export const hushWhileJumping = () => {
  stopHush?.(); // a new jump replaces the one before
  hushed = true;
  let settle = setTimeout(() => stopHush?.(), 600); // the jump can start a moment after the click
  const limit = setTimeout(() => stopHush?.(), 5000);
  const moving = () => {
    clearTimeout(settle);
    settle = setTimeout(() => stopHush?.(), 250);
  };
  const takeOver = () => stopHush?.();
  stopHush = () => {
    hushed = false;
    stopHush = null;
    clearTimeout(settle);
    clearTimeout(limit);
    window.removeEventListener("scroll", moving);
    window.removeEventListener("wheel", takeOver);
    window.removeEventListener("touchstart", takeOver);
    window.removeEventListener("keydown", takeOver);
  };
  window.addEventListener("scroll", moving, { passive: true });
  window.addEventListener("wheel", takeOver, { passive: true });
  window.addEventListener("touchstart", takeOver, { passive: true });
  window.addEventListener("keydown", takeOver);
};

/**
 * The portal rings between sections: a rising "air" swell while the rings fly towards the visitor,
 * landing on one bright tone. Pitched high enough (G5) for small phone and laptop speakers, which
 * barely play low notes, and a bit louder than the click so it is always heard.
 */
export const arrive = () =>
  !hushed &&
  whenRunning((ac) => {
    const now = ac.currentTime;
    if (noise) {
      // Swell: filtered noise whose filter opens up as the rings come closer (about half a second).
      const air = ac.createBufferSource();
      air.buffer = noise;
      air.loop = true;
      const sweep = ac.createBiquadFilter();
      sweep.type = "bandpass";
      sweep.Q.value = 0.8;
      sweep.frequency.setValueAtTime(600, now);
      sweep.frequency.exponentialRampToValueAtTime(3200, now + 0.45);
      const swell = ac.createGain();
      swell.gain.setValueAtTime(0.0001, now);
      swell.gain.exponentialRampToValueAtTime(0.16, now + 0.3);
      swell.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      air.connect(sweep).connect(swell).connect(master!);
      air.start(now);
      air.stop(now + 0.6);
    }
    chime(ac, now + 0.28); // the tone lands as the first ring reaches the screen
  });

/** One clear tone (G5 with a quiet octave): high enough for small speakers, soft enough to stay pleasant. */
const chime = (ac: AudioContext, now: number) => {
  const tone = ac.createOscillator();
  tone.type = "sine";
  tone.frequency.value = 784; // G5
  const overtone = ac.createOscillator();
  overtone.type = "sine";
  overtone.frequency.value = 1568; // one octave up, quieter, for clarity
  const soft = ac.createBiquadFilter();
  soft.type = "lowpass";
  soft.frequency.value = 5000;
  const amp = ac.createGain();
  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(0.3, now + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
  const overAmp = ac.createGain();
  overAmp.gain.value = 0.3;
  tone.connect(soft);
  overtone.connect(overAmp).connect(soft);
  soft.connect(amp).connect(master!);
  tone.start(now);
  overtone.start(now);
  tone.stop(now + 0.5);
  overtone.stop(now + 0.5);
};
