"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * useMediaQuery Hook
 * --------------------------------------------------------------
 * Returns true while the given CSS media query matches, and
 * re-renders the component when the result changes.
 *
 * The server cannot know the screen size, so the first render is
 * always `false`. React then switches to the real value right after
 * hydration, which avoids server/client markup mismatches.
 *
 * @param query - e.g. "(min-width: 768px)"
 * --------------------------------------------------------------
 */
export default function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false // Server snapshot
  );
}
