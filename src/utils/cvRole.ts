import { useSyncExternalStore } from "react";
import { config } from "../constants/config";

/**
 * The CV role the visitor picked in the hero ("software", "qa", "frontend" or "seo").
 * Shared by the CV picker and the 3D logo next to it, so both always show the same role.
 */
let current = config.cvs[0].id;
const listeners = new Set<() => void>();

export const setCvRole = (id: string) => {
  if (id === current) return;
  current = id;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useCvRole = () => useSyncExternalStore(subscribe, () => current);
