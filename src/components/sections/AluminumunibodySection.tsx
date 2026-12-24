import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";

/**
 * AluminumunibodySection Component
 * ------------------------------------------------------------------
 * A high-fidelity interactive section showcasing the iPhone 17 Pro's
 * aluminum unibody design and performance features.
 * 
 * Features:
 *  • Scroll-triggered animations using Framer Motion
 *  • Automatic video playback when the section enters the viewport
 *  • Mobile-friendly fallback image
 *  • Smooth fade and scale transitions for visual polish
 */
export default function AluminumunibodySection() {
  // --------------------- Refs ---------------------
  // Reference to the video element for playback control
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Reference to the section element to track its viewport visibility
  const sectionRef = useRef<HTMLElement | null>(null);

  // --------------------- State ---------------------
  // Tracks whether the video has ended to toggle fallback image
  const [videoEnded, setVideoEnded] = useState(false);

  // Tracks whether the video has already played to avoid replaying
  const [hasPlayed, setHasPlayed] = useState(false);

  // Tracks whether the viewport is mobile-sized (Tailwind sm breakpoint)
  const [isMobile, setIsMobile] = useState(false);

  // --------------------- Responsive Check ---------------------
  useEffect(() => {
    // Function to update the isMobile state on window resize
    const handleResize = () => setIsMobile(window.innerWidth < 640);

    handleResize(); // Initial check on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --------------------- Viewport Visibility ---------------------
  // Checks if the section is in view to trigger animations
  const isInView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  // --------------------- Video Playback Observer ---------------------
  useEffect(() => {
    if (isMobile) return; // Skip video playback on mobile

    const video = videoRef.current;
    if (!video || hasPlayed) return; // Skip if video is unavailable or already played

    // IntersectionObserver to play/pause video based on viewport visibility
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayed) {
            // Play video when section enters viewport
            video.play().catch(() => {}); // Catch potential autoplay rejection
            setHasPlayed(true);
          } else {
            // Pause video when section leaves viewport
            video.pause();
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of video is visible
    );

    observer.observe(video); // Start observing the video element
    return () => observer.disconnect(); // Cleanup observer on unmount
  }, [hasPlayed, isMobile]);

  // --------------------- Video End Event Listener ---------------------
  useEffect(() => {
    if (isMobile) return;

    const video = videoRef.current;
    if (!video) return;

    // Set videoEnded state when the video finishes playing
    const handleEnded = () => setVideoEnded(true);

    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded); // Cleanup listener
  }, [isMobile]);

  // --------------------- Animation Variants ---------------------
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 }, // Initial state: faded and slightly below
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] }, // Smooth easing
    },
  };

  // --------------------- Render ---------------------
  return (
    <section
      ref={sectionRef}
      className="bg-[var(--color-background)] relative text-[var(--color-text)] space-y-5 py-5 md:py-20 flex flex-col items-center text-center overflow-hidden"
    >
      {/* --------------------- Title --------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        className="title-text leading-tight flex flex-col"
      >
        <p className="small-title-text py-2">Performance</p>
        Next-Level Design Meets<span className="sm:-mb-3"></span>
        Everyday Power
      </motion.div>

      {/* --------------------- Description --------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
        className=" max-w-4xl text-center desc-text-static px-3"
      >
        <p>
          Meet the iPhone 17 Pro built to stand out and built to last. With its seamless aluminum
          unibody and bold new finishes, it’s as much a style statement as a powerhouse device.
          Inside you’ll find <span className="text-[var(--color-accent)] font-semibold">upgraded cameras, longer battery life and performance</span> that keeps up
          with your day all wrapped in a phone that looks and feels exceptional.
        </p>
      </motion.div>

      {/* --------------------- Video / Image --------------------- */}
      <div className="relative w-full h-[20vh] sm:h-[35vh] md:h-[50vh] my-15 flex justify-center items-center overflow-hidden">
        {/* Desktop Video */}
        {!isMobile && (
          <motion.video
            ref={videoRef}
            src="/vid/performancevid.mp4"
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
            initial={{ opacity: 1 }}
            animate={{ opacity: videoEnded ? 0 : 1 }} // Fade out when video ends
            transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          />
        )}

        {/* Fallback Image for Mobile / Video End */}
        <motion.img
          src="/img/phonesetHd.png"
          alt="iPhone 17 Pro aluminum unibody design"
          initial={{ opacity: isMobile ? 1 : 0, scale: 1.02 }}
          animate={{
            opacity: videoEnded || isMobile ? 1 : 0,
            scale: videoEnded || isMobile ? 1 : 1.02, // Slight scale animation
          }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          className="absolute w-full h-auto max-h-full object-contain opacity-90"
        />
      </div>
    </section>
  );
}
