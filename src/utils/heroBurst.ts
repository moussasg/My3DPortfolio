import { useSyncExternalStore } from "react";

/**
 * The hero "burst": fired once on first pointer/touch movement or scroll. The 3D logo (three.js)
 * and the stat cards (React) both listen to it, so they play one show together.
 */

let startedAt = -1; // performance.now() when the burst fired, -1 before
const listeners = new Set<() => void>();

export const triggerHeroBurst = () => {
  if (startedAt >= 0) return; // only the first interaction
  startedAt = performance.now();
  listeners.forEach((listener) => listener());
};

/** Milliseconds since the burst fired, or -1 if it has not fired yet (read inside the 3D frame loop). */
export const heroBurstElapsed = () => (startedAt < 0 ? -1 : performance.now() - startedAt);

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** True once the burst has fired (re-renders the component at that moment). */
export const useHeroBurst = () => useSyncExternalStore(subscribe, () => startedAt >= 0);
