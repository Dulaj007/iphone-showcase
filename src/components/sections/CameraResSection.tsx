"use client";

import Image from "next/image";
import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

/**
 * CameraResSection Component
 * --------------------------------------------------
 * Purpose:
 *  - Displays the camera resolution and hardware specifications of the device.
 *  - Includes smooth fade + slide animations for headings, images, and spec columns.
 *
 * Animation Logic:
 *  - Uses framer-motion's `useInView` hook to detect viewport entry.
 *  - When section enters view → elements fade in with upward motion.
 *  - When section exits view → elements revert to hidden state (since once: false).
 *
 * Structure Overview:
 *  1. Section Wrapper (viewport observer attached here)
 *  2. Heading Text Block
 *  3. Device Camera Image
 *  4. Three-column Camera Specification Blocks
 */

const CameraResSection = () => {
  /**
   * sectionRef
   * --------------------------------------------------
   *  - Attached to the root <section> element.
   *  - Passed into `useInView` to detect whether this section
   *    is visible on screen and trigger animations.
   */
  const sectionRef = useRef<HTMLElement | null>(null);

  /**
   * isInView
   * --------------------------------------------------
   * Options:
   *  - once: false → animation triggers whenever entering / exiting viewport.
   *  - margin: "-10% 0px" → increases sensitivity by adding negative top margin
   *    so animations trigger slightly before section fully enters screen.
   */
  const isInView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  /**
   * fadeUpVariant
   * --------------------------------------------------
   * Motion variants for framer-motion animation.
   * hidden → element is transparent + shifted downward.
   * visible → element fades in and slides upward smoothly.
   * Transition uses a cinematic cubic-bezier easing.
   */
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="text-[var(--color-white)] bg-[var(--color-background)] relative flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="w-full flex flex-col mt-16 md:mt-40 items-center z-20">

        {/** --------------------------------------------------
         * Heading Section
         * - Animated title + subtitle explaining the capabilities.
         * - Uses fadeUpVariant with no delay.
         -------------------------------------------------- */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center bg-transparent space-y-3 pb-8 md:pb-20 px-4 sm:px-6 md:px-12 lg:px-16"
        >
          <h2 className="title-text">
            <span className="text-[var(--text-secondary)] font-light">Like having</span>{" "}
            8 pro lenses in your pocket.
          </h2>
          <p className="sub-title-text">
            <span className="text-[var(--text-secondary)] font-light">Super-high-resolution</span>{" "}
            24MP photos by default.
          </p>
        </motion.div>

        {/** --------------------------------------------------
         * Camera Image Section
         * - Displays a wide device camera module.
         * - Staggered animation via delay for better layering.
         -------------------------------------------------- */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
          className="w-full relative z-10"
        >
          <Image
            src="/img/camMac.png"
            alt="Phone Camera Module"
           
            width={1920}
            height={1080}
            className="w-full h-auto object-cover shadow-[0_45px_40px_-10px_var(--color-black)]/70"
          />
        </motion.div>

        {/** --------------------------------------------------
         * Camera Specifications Section
         * - Three feature blocks (Main, Ultra Wide, Telephoto)
         * - Each block lists focal length, aperture, and pixel size.
         * - Appears with slight staggered delay.
         -------------------------------------------------- */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
          className="w-full py-12 md:py-20 px-4 sm:px-6 md:px-16 lg:px-32 flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-16 z-20"
        >

          {/** --------------------------------------------------
           * Main Camera Block
           * - Includes resolution, focal lengths, aperture, and pixel size.
           -------------------------------------------------- */}
          <div className="flex-1 text-center md:text-left pb-6 md:pb-0 lg:pr-6">
            <h3 className="sub-title-text mb-3 border-b border-[var(--color-border)] pb-5">
              48MP Fusion Main Camera
            </h3>
            <ul className="list-none space-y-2 sm:space-y-2 desc-text pt-3">
              <li>24/48 mm focal length (1x/2x)</li>
              <li>ƒ/1.78 aperture</li>
              <li>2.44 µm quad-pixel (1.22 µm individual)</li>
            </ul>
          </div>

          {/** --------------------------------------------------
           * Ultra Wide Camera Block
           -------------------------------------------------- */}
          <div className="flex-1 text-center md:text-left pb-6 md:pb-0 lg:pr-6">
            <h3 className="sub-title-text mb-3 border-b border-[var(--color-border)] pb-5">
              48MP Fusion Ultra Wide Camera
            </h3>
            <ul className="list-none space-y-2 sm:space-y-2 desc-text pt-3">
              <li>13 mm focal length (.5x/macro)</li>
              <li>ƒ/2.2 aperture</li>
              <li>1.4 µm quad-pixel (0.7 µm individual)</li>
            </ul>
          </div>

          {/** --------------------------------------------------
           * Telephoto Camera Block
           -------------------------------------------------- */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="sub-title-text mb-3 border-b border-[var(--color-border)] pb-5">
              48MP Fusion Telephoto Camera
            </h3>
            <ul className="list-none space-y-2 sm:space-y-2 desc-text pt-3">
              <li>100/200 mm focal length (4x/8x)</li>
              <li>ƒ/2.8 aperture</li>
              <li>1.4 µm quad-pixel (0.7 µm individual)</li>
            </ul>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default CameraResSection;