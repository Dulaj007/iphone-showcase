"use client";

import {  useState } from "react";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import Image from "next/image";
import useTheme from "@/components/hooks/useTheme"; 

/**
 * Navbar Component
 * ------------------------------------------------------
 * This component controls:
 *  - The main navigation bar.
 *  - Theme toggling (light/dark).
 *  - Animated expansion into a product showcase view.
 *  - High-performance framer-motion transitions.
 *
 * It uses parent-provided handlers (e.g., onToggleColor) to
 * sync external UI changes such as updating 3D model colors.
 * 
 * All animation is driven with Framer Motion’s useAnimation controllers
 * for fine-grained control over transition sequences.
 * ------------------------------------------------------
 */

type NavbarProps = {
  // Parent callback to toggle model colors or other external UI effects
  onToggleColor: () => void;
};

export default function Navbar({ onToggleColor }: NavbarProps) {
  // Controls whether the expanded product showcase is visible
  const [showShape, setShowShape] = useState(false);

  // Theme values from custom hook
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  /** SVG icon path definitions for theme transition animation */
  const sunCircle = "M400 566.667C492.047 566.667 566.667 492.047 566.667 400C566.667 307.953 492.047 233.333 400 233.333C307.953 233.333 233.333 307.953 233.333 400C233.333 492.047 307.953 566.667 400 566.667Z";

  const moonPath =
    "M420 450" +
    "C530 450 630 365 630 270" +
    "C420 330 340 200 430 0" +
    "C320 0 170 140 200 250" +
    "C200 350 320 450 420 450Z";

  const sunRays = [
    "M400 66.6667V133.333",
    "M400 666.667V733.333",
    "M133.333 400H66.6667",
    "M733.333 400H666.667",
    "M659.26 140.755L585.193 208.475",
    "M140.739 140.755L214.806 208.475",
    "M214.811 585.19L140.737 659.263",
    "M659.26 659.243L585.193 585.17",
  ];

  /** Animation controllers for coordinated motion sequences */
  const navbarControls = useAnimation();
  const contentControls = useAnimation();
  const svgControls = useAnimation();
  const arrowControls = useAnimation();
  const buyContentControls = useAnimation();

  /**
   * handleBuyClick
   * ------------------------------------------------------
   * Expands the navbar downward into a fullscreen product
   * showcase. Uses chained async animations to ensure each
   * step completes before the next begins.
   */
  const handleBuyClick = async () => {
    if (!showShape) {
      // Shrink navbar + fade out main content
      await Promise.all([
        navbarControls.start({ maxWidth: "10rem", transition: { duration: 0.7, ease: "easeInOut" } }),
        contentControls.start({ opacity: 0, y: -20, transition: { duration: 0.5 } }),
      ]);

      // Slide entire navbar down + reveal SVG
      await Promise.all([
        navbarControls.start({ y: "100vh", transition: { duration: 1, ease: "easeInOut" } }),
        svgControls.start({ y: "-20%", transition: { duration: 1, ease: "easeInOut" } }),
      ]);

      // Reveal product content + arrow
      buyContentControls.start({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.3 } });
      arrowControls.start({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.5 } });

      setShowShape(true);
    }
  };

  /**
   * handleArrowClick
   * ------------------------------------------------------
   * Collapses the product showcase and restores the navbar
   * to its original location and size.
   */
  const handleArrowClick = async () => {
    // Hide arrow and product content
    await arrowControls.start({ opacity: 0, y: 20, transition: { duration: 0.3 } });
    await buyContentControls.start({ opacity: 0, y: -20, transition: { duration: 0.3 } });

    // Move navbar back to top + reposition SVG shape
    await Promise.all([
      navbarControls.start({ y: 0, transition: { duration: 1, ease: "easeInOut" } }),
      svgControls.start({ y: "-175%", transition: { duration: 1.5, ease: "easeInOut" } }),
    ]);

    // Restore navbar width + fade main content back in
    await Promise.all([
      navbarControls.start({ maxWidth: "72rem", transition: { duration: 0.7, ease: "easeInOut" } }),
      contentControls.start({ opacity: 1, y: 0, transition: { duration: 0.5 } }),
    ]);

    setShowShape(false);
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-500 transition-all duration-700 ${showShape ? "h-screen" : "h-auto"}`}>
      
      {/* ---------- Animated SVG Background ---------- */}
      <motion.div
        className="absolute hidden lg:block top-0 left-1/2 -translate-x-1/2 w-[90%] pointer-events-none"
        initial={{ y: "-100%" }}
        animate={svgControls}
      >
        <svg
          viewBox="0 0 1440 1001"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          {/* Large curved background shape */}
          <path
            d="M1440 847C1440 872.863 1420.36 894.138 1395.19 896.733C1392.8 896.806 1390.46 896.893 1388.17 897C1323.01 900.037 1296.87 917.217 1284.84 961.766C1279.91 984.205 1259.92 1001 1236 1001H207C183.925 1001 164.501 985.369 158.738 964.118L158 965C146.535 918.778 121.343 900.677 56.9238 897.156L53.8262 897C50.6912 896.854 47.4658 896.742 44.1475 896.66C19.2909 893.762 9.83203e-07 872.634 0 847V0H1440V847Z"
            fill="var(--color-background)"
            stroke="var(--color-border)"
          />
        </svg>

        {/* Product showcase (visible only when expanded) */}
        <AnimatePresence>
          {showShape && (
            <motion.div
              className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-7xl px-6 text-[var(--text-primary)] z-400"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.7 } }}
              exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
            >
              <div className="max-w-7xl flex flex-col justify-center items-center p-6 rounded-2xl space-y-2 bg-[var(--color-background)]">
                
                {/* Product Heading */}
                <h1 className="text-4xl">iPhone 17 Pro</h1>

                {/* Product Image */}
                <Image src="/img/BuyImages/buyImg2.png" alt="iPhone 17 Pro" width={500} height={500} />

                {/* Price Info */}
                <p className="text-xl font-semibold text-[var(--text-secondary)]">
                  From $1099 or $45.79/mo. for 24 mo.*
                </p>

                {/* Small description */}
                <p className="text-sm opacity-90 text-[var(--text-secondary)]">
                  Innovative design for ultimate performance and battery life.
                </p>

                {/* Buy Button */}
                <a
                  href="https://www.apple.com/iphone-17-pro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 gradient-orange-btn bg-gradient-animate inline-block text-center"
                >
                  Buy Now
                </a>

                {/* Long description (desktop only) */}
                <p className="max-w-5xl mt-5 opacity-80 text-center text-[var(--text-secondary)] text-sm hidden lg:block">
                  The iPhone 17 Pro features a durable forged aluminum body, Ceramic Shield 2 for enhanced protection,
                  and the powerful A19 Pro chip. Its 48MP Pro Fusion camera offers 8x optical-quality zoom and Dual
                  Capture video, while Apple Intelligence tools make every experience smarter.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ---------- NAVBAR CORE CONTAINER ---------- */}
      <motion.div
        className="relative z-50 mx-auto w-full flex justify-center"
        animate={navbarControls}
        initial={{ maxWidth: "72rem", y: 0 }}
      >
        <motion.div
          className="flex items-center justify-between mt-2.5 h-10 backdrop-blur-xl 
            bg-[var(--color-black)]/30
            bg-gradient-to-r from-transparent via-white/15 to-transparent
            bg-[length:200%_200%] bg-gradient-animate-slow
            transition-all duration-900
            rounded-4xl p-7 lg:pr-7 lg:pl-10 mx-3 border border-[var(--color-border)]/10 shadow-2xl w-full"
          animate={{ justifyContent: showShape ? "center" : "space-between" }}
        >
          
          {/* ---------- NAVBAR CONTENT ---------- */}
          <motion.div animate={contentControls} className="flex items-center w-full justify-between">
            {!showShape && (
              <>
                {/* Brand Label */}
                <span className="font-medium text-lg sm:text-2xl drop-shadow-[0_0_12px_rgba(000,000,000,0.9)]
                transition-all duration-500 bg-[var(--color-white)]/90 bg-clip-text text-transparent tracking-tight">
                  iPhone 17 Pro
                </span>

                {/* Right-side action buttons */}
                <div className="flex gap-3 items-center justify-end md:justify-start">
                  
                  {/* ---------- THEME TOGGLE BUTTON ---------- */}
                  <button
                    onClick={() => {
                      toggleTheme();      // Update theme mode
                      onToggleColor();    // Sync external color (e.g., 3D phone model)
                    }}
                    aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
                    className="relative rounded-full transition hover:scale-110"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.svg
                        key={isDark ? "sun" : "moon"}
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 800 800"
                        className="w-9 h-9"
                        initial={{
                          rotate: isDark ? 10 : -20,
                          scale: isDark ? 0.8 : 0.9,
                          opacity: 0,
                        }}
                        animate={{
                          rotate: 0,
                          scale: isDark ? 1 : 1.1,
                          opacity: 1,
                          y: isDark ? 0 : 8,
                        }}
                        exit={{
                          rotate: isDark ? 90 : -10,
                          scale: 0.8,
                          opacity: 0,
                          y: isDark ? -4 : 4,
                        }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                      >

                        {/* SVG gradient definitions */}
                        <defs>
                          <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#FFC107" />
                            <stop offset="100%" stopColor="#FF6D00" />
                          </linearGradient>

                          <linearGradient id="moonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#2196F3" />
                            <stop offset="100%" stopColor="#0D47A1" />
                          </linearGradient>

                          {/* Soft glow shadow */}
                          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                            <feDropShadow
                              dx="0"
                              dy="0"
                              stdDeviation="50"
                              floodColor={isDark ? "#FF6D00" : "#2196F3"}
                              floodOpacity="0.6"
                            />
                          </filter>
                        </defs>

                        {/* Main Sun/Moon shape */}
                        <motion.path
                          d={isDark ? sunCircle : moonPath}
                          stroke={`url(#${isDark ? "sunGradient" : "moonGradient"})`}
                          strokeWidth="60"
                          fill="none"
                          strokeLinecap="round"
                          filter="url(#shadow)"
                          animate={isDark ? { scale: [1, 1.02, 1] } : {}}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        />

                        {/* Animated sun rays */}
                        {sunRays.map((d, i) => (
                          <motion.path
                            key={i}
                            d={d}
                            stroke="#FFC107"
                            strokeWidth="25"
                            strokeLinecap="round"
                            initial={{ opacity: isDark ? 1 : 0 }}
                            animate={{
                              opacity: isDark ? [2, 1, 2] : 0,
                              scale: isDark ? [1.1, 1.2, 1] : 1,
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.7,
                            }}
                          />
                        ))}
                      </motion.svg>
                    </AnimatePresence>
                  </button>

                  {/* Explore → triggers fullscreen expansion */}
                  <button
                    onClick={handleBuyClick}
                    className="hidden lg:flex px-5 py-1 white-static-btn"
                  >
                    Explore
                  </button>

                  {/* Buy anchor link */}
                 <a
                  href="https://www.apple.com/iphone-17-pro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative px-5 py-1 gradient-orange-btn bg-gradient-animate inline-block text-center"
                >
                  Buy
                </a>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ---------- Collapse Arrow (only visible in expanded view) ---------- */}
      {showShape && (
        <motion.div
          animate={arrowControls}
          initial={{ opacity: 1, y: 20 }}
          className="absolute left-1/2 bottom-25.5 -translate-x-1/2 flex flex-col items-center gap-5 z-50"
        >
          <motion.button
            onClick={handleArrowClick}
            aria-label="Close product showcase"
            className="py-4 rounded-full px-[5rem] bg-[var(--color-white)] shadow-2xl
              mix-blend-lighten transition-all duration-300 flex items-center justify-center"
          >
            <Image
              src="/Icons/upArrow.svg"
              alt="Up Arrow"
              width={32}
              height={32}
              className="opacity-90 hover:opacity-100 transition-all duration-300"
            />
          </motion.button>
        </motion.div>
      )}
    </nav>
  );
}
