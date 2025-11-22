"use client";

import { JSX, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type SplashScreenProps = {
  progress: number;   // 0 → 100 from useProgress()
  isLoaded: boolean;  // true when progress === 100
};

export default function SplashScreen({ progress, isLoaded }: SplashScreenProps): JSX.Element {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (isLoaded) {
      // Delay to allow fade-out animation
      setTimeout(() => setShow(false), 400);
    }
  }, [isLoaded]);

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
            {/* Loading bar */}
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>

          {/* Percentage text */}
          <motion.p
            className="text-white mt-3 text-sm tracking-widest"
            key={progress}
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
