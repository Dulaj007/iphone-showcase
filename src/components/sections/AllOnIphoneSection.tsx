import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion, useInView, Variants } from "framer-motion";

/**
 * AllOnIphoneSection Component
 * --------------------------------------------------
 * A high-impact product showcase section featuring:
 * - GSAP scroll-based animations for image scaling & spacing
 * - Framer Motion fade-up effects for headings and text
 * - Fully responsive desktop & mobile layouts
 *
 * The design highlights three iPhone images arranged visually
 * with dynamic scroll interactions, complemented by smooth
 * text reveal animations to create a premium Apple-like feel.
 */

gsap.registerPlugin(ScrollTrigger);

export default function AllOnIphoneSection() {
  /** ------------------------------------------------------------------
   * Refs Setup
   * -------------------------------------------------------------------
   * These references capture live DOM nodes which GSAP needs to animate.
   * - sectionRef: Entire section used as ScrollTrigger’s activation point
   * - containerRef: Wraps the image trio; its gap is animated on scroll
   * - centerImageRef: Targets the center image so its width can shrink
   * ------------------------------------------------------------------ */
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const centerImageRef = useRef<HTMLDivElement>(null);

  /** ------------------------------------------------------------------
   * In-View Detection
   * -------------------------------------------------------------------
   * useInView from Framer Motion tracks when the section is visible.
   * This triggers text fade animations only when the user scrolls near.
   *
   * margin: "-10% 0px" allows the animations to begin slightly earlier
   * ensuring smoother perception and reducing abrupt transitions.
   * ------------------------------------------------------------------ */
  const isInView = useInView(sectionRef, {
    once: false,
    margin: "-10% 0px",
  });

  /** ------------------------------------------------------------------
   * Framer Motion Animation Variants
   * -------------------------------------------------------------------
   * Defines a reusable fade-up animation with gentle easing.
   * Used for the heading and the description paragraph.
   * ------------------------------------------------------------------ */
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  /** ------------------------------------------------------------------
   * GSAP Scroll-triggered Animations
   * -------------------------------------------------------------------
   * A timeline is created with ScrollTrigger to animate elements
   * in sync with the user’s scroll progress.
   *
   * Effects:
   * - The gap between images shrinks (more compact layout on scroll)
   * - Center image width is reduced (making the trio feel dynamic)
   *
   * scrub: true → The animation is tied directly to scrollbar movement.
   * ------------------------------------------------------------------ */
  useEffect(() => {
    if (!sectionRef.current || !containerRef.current || !centerImageRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 20%",   // When the section top hits 20% of viewport height
        end: "bottom 60%",  // Ends when bottom reaches 60% of viewport
        scrub: true,        // Smooth scroll-linked animation
      },
    });

    // Reduce spacing between the three images
    tl.to(containerRef.current, { gap: "5px", duration: 1 }, 0);

    // Slightly shrink the center image width for depth effect
    tl.to(centerImageRef.current, { width: 360, duration: 1 }, 0);

    // Stop the animation and its scroll listener on unmount
    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  /** ------------------------------------------------------------------
   * Component JSX Structure
   * -------------------------------------------------------------------
   * Layout overview:
   * - Section container with vertical alignment
   * - Animated title + subtitle using fade-up motion
   * - Desktop layout: Three horizontally aligned images
   * - Mobile layout: Condensed centered trio with smaller sizes
   * - Descriptive paragraph with delayed fade-up animation
   * ------------------------------------------------------------------ */
  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col justify-center items-center h-auto overflow-hidden py-10 bg-[var(--color-background)]"
    >
      {/* -------------------- Section Title Block -------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-3xl mb-8 lg:max-w-7xl text-center px-6"
      >
        <p className="small-title-text">All in the family</p>

        <h2 className="title-text leading-snug">
          All the must-haves.
          <span className="inline lg:hidden">&nbsp;</span>
          <br className="hidden lg:block" />
          All on iPhone.
        </h2>
      </motion.div>

      {/* -------------------- Desktop Image Layout -------------------- */}
      <div
        ref={containerRef}
        className="flex-row items-center justify-center max-w-7xl w-full gap-30 hidden md:flex"
      >
        {/* Left Static Image */}
        <div className="flex-shrink-0">
          <Image
            src="/img/All-in/im01.png"
            alt="Image 01"
            width={250}
            height={500}
            className="object-cover"
            
          />
        </div>

        {/* Center Image (Animated by GSAP) */}
        <div ref={centerImageRef} className="flex-shrink-0">
          <Image
            src="/img/All-in/im02.png"
            alt="Image 02"
            width={450}   // Initial width before scroll animation
            height={500}
            className="object-cover"
          />
        </div>

        {/* Right Static Image */}
        <div className="flex-shrink-0">
          <Image
            src="/img/All-in/im03.png"
            alt="Image 03"
            width={250}
            height={500}
            className="object-cover"
          />
        </div>
      </div>

      {/* -------------------- Mobile Image Layout -------------------- */}
      <div className="flex-row items-center justify-center max-w-full w-full gap-3 px-10 flex md:hidden">
        <div>
          <Image
            src="/img/All-in/im01.png"
            alt="Image 01"
            width={110}
            height={200}
            className="object-cover"
          />
        </div>

        <div>
          <Image
            src="/img/All-in/im02.png"
            alt="Image 02"
            width={150}
            height={200}
            className="object-cover"
          />
        </div>

        <div>
          <Image
            src="/img/All-in/im03.png"
            alt="Image 03"
            width={110}
            height={200}
            className="object-cover"
          />
        </div>
      </div>

      {/* -------------------- Description Text -------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.2 }} // Slight delay for professional staggering
        className="max-w-4xl text-center desc-text-static py-5 mb-12 leading-relaxed px-6"
      >
        <p>
          The latest iPhone models come packed with advanced capabilities. Helpful Apple
          Intelligence features such as visual intelligence13 and Writing Tools to make
          your everyday easier. Fast, secure connections with{" "}
          <span className="text-[var(--color-accent)]">
            Wi-Fi 7,14 Bluetooth 6, 5G connectivity,15 and eSIM.
          </span>{" "}
          16 And safety features like Messages via satellite designed to give you peace of mind.
        </p>
      </motion.div>
    </section>
  );
}
