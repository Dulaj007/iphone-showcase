import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";

/**
 * SelfieCameraSection Component
 * --------------------------------------------------
 * Highlights the 18MP Center Stage front camera with interactive visuals.
 *
 * Features:
 *  - Automatic video playback once on desktop, then fades out to show an image.
 *  - Mobile devices skip the video entirely and show the image immediately.
 *  - Smooth fade and scale transitions for text and media elements.
 */
export default function SelfieCameraSection() {
  // --------------------- Refs ---------------------
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference to the video element for playback control
  const sectionRef = useRef<HTMLElement | null>(null); // Reference to the section for scroll detection

  // --------------------- Viewport Visibility ---------------------
  // Detects if the section is currently visible in the viewport
  const isInView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  // --------------------- State ---------------------
  const [hasPlayed, setHasPlayed] = useState(false); // Ensures the video plays only once
  const [videoEnded, setVideoEnded] = useState(false); // Tracks whether the video has finished playing
  const [isMobile, setIsMobile] = useState(false); // Tracks if the viewport is mobile-sized

  // --------------------- Responsive Check ---------------------
  useEffect(() => {
    // Function to detect mobile viewport based on Tailwind 'sm' breakpoint (<640px)
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize(); // Initial check on component mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize); // Cleanup listener on unmount
  }, []);

  // --------------------- Intersection Observer to Auto-Play Video ---------------------
  useEffect(() => {
    if (isMobile) return; // Skip video playback on mobile

    const video = videoRef.current;
    if (!video || hasPlayed) return; // Skip if no video or already played

    // IntersectionObserver to play video when section enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!hasPlayed && entry.isIntersecting) {
            video.play().catch(() => {}); // Attempt to play video; ignore autoplay restrictions
            setHasPlayed(true); // Mark as played to prevent repeated playback
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the video is visible
    );

    observer.observe(video); // Start observing the video element
    return () => observer.disconnect(); // Cleanup observer on unmount
  }, [hasPlayed, isMobile]);

  // --------------------- Handle Video End ---------------------
  useEffect(() => {
    if (isMobile) return; // Skip on mobile

    const video = videoRef.current;
    if (!video) return;

    // Callback to update state when video finishes playing
    const handleEnded = () => setVideoEnded(true);
    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded); // Cleanup listener on unmount
  }, [isMobile]);

  // --------------------- Framer Motion Variants ---------------------
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 }, // Initial hidden state: faded and shifted down
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.5, ease: [0.25, 0.1, 0.25, 1] }, // Smooth easing animation
    },
  };

  // --------------------- Render ---------------------
  return (
    <section
      ref={sectionRef}
      className="
       bg-gradient-to-b from-transparent via-[var(--color-black)]/50 to-[var(--color-black)]
       relative text-[var(--color-text)] py-10 sm:py-20 px-6 flex flex-col items-center text-center overflow-hidden
      "
    >
      {/* ---------- Section Title ---------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"} // Trigger animation when in viewport
        className="max-w-3xl mb-1 md:mb-6 lg:max-w-7xl"
      >
        <h2 className="title-text leading-snug">
          18MP Center Stage front camera.
          <span className="inline lg:hidden">&nbsp;</span>
          <br className="hidden lg:block" />
          It’s a total frame changer.
        </h2>
      </motion.div>

      {/* ---------- Description Text ---------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.2 }} // Staggered fade-in for better flow
        className="max-w-5xl mt-3 desc-text-static mb-12 leading-relaxed"
      >
        <p>
          The new front camera gives you flexible ways to frame your photos and
          videos — and so much more. Tap to expand the field of view and rotate
          from portrait to landscape <span className="text-[var(--color-white)]">without moving your iPhone.</span>
          And when friends join the shot, the field of view expands so you get more friendsies in your selfies.
        </p>
      </motion.div>

      {/* ---------- Media Section: Video on Desktop, Image on Mobile ---------- */}
      <div className="w-full max-w-9xl mb-10 flex justify-center relative">
        {/* Video element for desktop */}
        {!isMobile && (
          <motion.video
            ref={videoRef}
            src="/vid/SelfieClip1.mp4"
            muted
            playsInline
            className="rounded-2xl max-h-[400px] sm:max-h-[600px] w-auto shadow-[0_20px_40px_-10px_var(--color-black)] absolute"
            initial={{ opacity: 1 }}
            animate={{ opacity: videoEnded ? 0 : 1 }} // Fade out when video ends
            transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          />
        )}

        {/* Image displayed after video ends OR on mobile */}
        <motion.img
          src="/img/upgrade/18MP_Center_Stage_camera.png" // Fallback image
          alt="18MP Center Stage front camera"
          className="rounded-2xl max-h-[400px] sm:max-h-[600px] w-auto shadow-[0_20px_40px_-10px_var(--color-black)]"
          initial={{ opacity: isMobile ? 1 : 0, scale: 1.02 }}
          animate={{
            opacity: videoEnded || isMobile ? 1 : 0, // Show image if video ended or mobile
            scale: videoEnded || isMobile ? 1 : 1.02, // Slight zoom animation
          }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
        />
      </div>

      {/* ---------- Bottom Description ---------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.3 }} // Staggered fade-in for sequential flow
        className="max-w-2xl desc-text-static leading-relaxed"
      >
        <p>
          An all-new square sensor enables zoom and rotate options for more
          flexible ways to frame selfies and videos. And it gets everyone in a
          group shot — automatically.
        </p>
      </motion.div>
    </section>
  );
}
