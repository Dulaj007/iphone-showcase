"use client";

import { useEffect, useState } from "react";

/**
 * useTheme Hook
 * --------------------------------------------------------------
 * A global light/dark theme manager that:
 *  - Syncs the theme with <html data-theme="...">.
 *  - Detects the user's OS color preference on first load.
 *  - Stores the active theme inside the HTML dataset. It is not saved
 *    anywhere else, so a page reload goes back to the OS preference.
 *  - Provides a toggleTheme() function with smooth transitions.
 *
 * This hook ensures:
 *  - React UI and global CSS remain in sync.
 *  - A polished fade animation on theme change.
 * --------------------------------------------------------------
 */
export default function useTheme() {
  /**
   * theme
   * ----------------------------------------------------------
   * Current active theme ("light" or "dark").
   * Always kept in sync with <html data-theme="...">.
   */
  const [theme, setTheme] = useState<"light" | "dark">("light");

  /**
   * Initial Theme Setup
   * ----------------------------------------------------------
   * Runs once on mount:
   *  - Checks if <html data-theme> already has a value.
   *  - If not, detects the user's OS preference (prefers-color-scheme).
   *  - Sets both React state and <html data-theme="...">.
   *
   * Effects run after the first paint, so the page can briefly show the
   * default theme. The splash screen covers this.
   */
  useEffect(() => {
    const html = document.documentElement;

    const stored = html.dataset.theme;
    if (stored === "light" || stored === "dark") {
      // Use theme already stored in the DOM
      setTheme(stored);
    } else {
      // Otherwise detect system preference and apply
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      const resolved = prefersDark ? "dark" : "light";

      html.dataset.theme = resolved;
      setTheme(resolved);
    }
  }, []);

  /**
   * toggleTheme
   * ----------------------------------------------------------
   * Switches between "light" and "dark".
   * Also:
   *  - Adds a temporary CSS class for smooth transitions.
   *  - Updates <html data-theme>.
   *  - Syncs React state with the new theme.
   *
   * Removes the transition class after 700ms to reset animation.
   */
  const toggleTheme = () => {
    const html = document.documentElement;

    // Enable global CSS transition
    html.classList.add("theme-transition");

    // Determine the next theme
    const newTheme = theme === "light" ? "dark" : "light";
    html.dataset.theme = newTheme;
    setTheme(newTheme);

    // Clean up transition class after animation completes
    setTimeout(() => html.classList.remove("theme-transition"), 700);
  };

  /** Returned API */
  return { theme, toggleTheme };
}
