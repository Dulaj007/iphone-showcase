"use client";

import { JSX, useEffect, useState } from "react";
import { motion, AnimatePresence, Variants, Transition } from "framer-motion";

type SplashScreenProps = {
  isLoaded: boolean; // whether the main 3D content has finished loading
};

export default function SplashScreen({ isLoaded }: SplashScreenProps): JSX.Element {
  const [show, setShow] = useState(true);

  // Hide splash screen when 3D model is loaded
  useEffect(() => {
    if (isLoaded) {
      setShow(false);
    }
  }, [isLoaded]);



  const dotVariants: Variants = {
    hidden: { scale: 0.5, opacity: 0.3 },
    visible: { scale: 1.2, opacity: 1 },
  };

  const logoAnimate = {
    scale: [1, 1.05, 1],
    rotate: [0, 5, -5, 0],
  };

  const logoTransition: Transition = {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#000000] via-[#361800] to-[#000000]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {/* Continuous slow pulse wrapper */}
          <motion.div
            className="w-18 h-16 mb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            animate={logoAnimate}
            transition={logoTransition}
          >
            <motion.img
              src="/Icons/apple-logo.png"
              alt="Apple Logo"
              className="w-18 h-16"
              initial={false}
              animate={logoAnimate}
              transition={logoTransition}
            />
          </motion.div>

          {/* Pulsing dots loader */}
          <div className="flex space-x-3 mt-25">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-5 h-5 bg-white rounded-full"
                variants={dotVariants}
                initial="hidden"
                animate="visible"
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  repeatType: "mirror",
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
