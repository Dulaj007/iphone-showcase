"use client";

import { JSX, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Props for the SplashScreen component
 */
type SplashScreenProps = {
  progress: number;   // Loading progress (0 → 100) from useProgress()
  isLoaded: boolean;  // True when loading is complete (progress === 100)
};

/**
 * SplashScreen Component
 * Displays a full-screen loading screen with a logo, animated progress bar, and percentage text.
 * Disables page scrolling while visible.
 */
export default function SplashScreen({ progress, isLoaded }: SplashScreenProps): JSX.Element {
  // State to control whether the splash screen is visible
  const [show, setShow] = useState(true);

  // Pending hide timer, kept so it can be cleared on unmount
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  /**
   * Effect: Hide splash screen after loading is complete
   * Adds a small delay (400ms) to allow fade-out animation
   *
   * The timer is not cleared when isLoaded changes back to false: progress can
   * drop below 100 when another asset starts loading, and the splash screen
   * should still close.
   */
  useEffect(() => {
    if (isLoaded) {
      hideTimer.current = setTimeout(() => setShow(false), 400);
    }
  }, [isLoaded]);

  // Effect: Cancel a pending hide when the component unmounts
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  /**
   * Effect: Disable page scrolling while splash screen is visible
   * Restores default scrolling when splash screen is hidden or component unmounts
   */
  useEffect(() => {
    if (show) {
      document.body.style.overflow = "hidden";   // Disable scroll
    } else {
      document.body.style.overflow = "";         // Restore scroll
    }

    // Cleanup: Restore scroll if component unmounts before hiding splash screen
    return () => {
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          {/* Logo */}
          <motion.img
            src="/Icons/apple-logo.png"
            alt="Apple Logo"
            className="w-15 h-14 mb-3"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Loading bar container */}
          <div className="w-64 h-2 bg-white/20 rounded-full overflow-hidden">
            {/* Animated loading bar */}
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>

          {/* Loading percentage text */}
          <motion.p
            className="text-white mt-3 text-sm tracking-widest"
            key={progress}               // Re-render on progress change
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Math.floor(progress)}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
