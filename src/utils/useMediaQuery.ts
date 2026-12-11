import { useEffect, useState } from "react";

/** True while the CSS media query matches (updates when the screen is resized or rotated). */
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches
  );

  useEffect(() => {
    const list = window.matchMedia(query);
    setMatches(list.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);

  return matches;
};

/**
 * Screens big enough for the 3D scenes (three.js, the 3D models and the background).
 * Phones never download them: they get a lighter page that scrolls smoothly and saves battery.
 */
export const DESKTOP_3D_QUERY = "(min-width: 768px)";

/** Touch screens without a mouse: no tilt-on-hover effects there (they fight with scrolling). */
export const TOUCH_QUERY = "(hover: none)";
