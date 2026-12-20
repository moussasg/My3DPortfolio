import { useSyncExternalStore } from "react";
import { config } from "../constants/config";

/**
 * The CV role the visitor picked in the hero ("software", "qa", "frontend" or "seo").
 * Shared by the CV picker and the 3D logo next to it, so both always show the same role.
 */
const defaultCv = config.cvs.find((cv) => cv.id === "software" && cv.role.trim().length > 0);
if (!defaultCv) {
  throw new Error("The default Software Engineer CV role is not configured.");
}

let current = defaultCv.id;
const listeners = new Set<() => void>();

export const setCvRole = (id: string) => {
  const cv = config.cvs.find((candidate) => candidate.id === id && candidate.role.trim().length > 0);
  if (!cv) {
    throw new Error(`Cannot select an unknown or incomplete CV role: ${id}`);
  }
  if (id === current) return;
  current = id;
  listeners.forEach((listener) => listener());
};

export const getCvRole = (id: string) =>
  config.cvs.find((cv) => cv.id === id && cv.role.trim().length > 0) ?? defaultCv;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useCvRole = () => useSyncExternalStore(subscribe, () => current);
