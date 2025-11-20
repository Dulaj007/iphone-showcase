import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, Variants } from "framer-motion";

/**
 * PowerSection Component
 * ------------------------------------------------------------------
 * This component showcases the "Power" capabilities of the iPhone 17 Pro.
 * It features:
 *  - Responsive behavior (skips video on mobile)
 *  - Automatic video playback when the section enters the viewport
 *  - Smooth Framer Motion animations for text, video, and images
 *  - Fade in/out transitions based on video state
 */
export default function PowerSection() {
  // --------------------- Refs ---------------------
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference to the video element
  const sectionRef = useRef<HTMLElement | null>(null); // Reference to the entire section for viewport detection

  // --------------------- State ---------------------
  const [videoEnded, setVideoEnded] = useState(false); // Tracks if video playback has ended
  const [hasPlayed, setHasPlayed] = useState(false); // Ensures video plays only once when entering viewport
  const [isMobile, setIsMobile] = useState(false); // Detects mobile screen width to skip video

  // --------------------- Responsive screen check ---------------------
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640); // Tailwind 'sm' breakpoint for mobile
    handleResize(); // Check immediately on mount
    window.addEventListener("resize", handleResize); // Update on window resize
    return () => window.removeEventListener("resize", handleResize); // Cleanup
  }, []);

  // --------------------- Intersection Observer for in-view detection ---------------------
  // Framer Motion's useInView hook used for text animations
  const isInView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  // --------------------- Automatic video playback when section is in view ---------------------
  useEffect(() => {
    if (isMobile) return; // Skip video logic on mobile

    const video = videoRef.current;
    if (!video || hasPlayed) return; // Avoid multiple observers

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayed) {
            // Play video when in view for the first time
            video.play().catch(() => {}); // Ignore play errors (e.g., autoplay restrictions)
            setHasPlayed(true);
          } else {
            // Pause video when not in view
            video.pause();
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of video is visible
    );

    observer.observe(video); // Observe the video element
    return () => observer.disconnect(); // Cleanup observer on unmount
  }, [hasPlayed, isMobile]);

  // --------------------- Video end event listener ---------------------
  // Updates state when the video finishes playing
  useEffect(() => {
    if (isMobile) return; // Skip on mobile

    const video = videoRef.current;
    if (!video) return;

    const handleEnded = () => setVideoEnded(true); // Update state when video ends
    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded); // Cleanup event listener
  }, [isMobile]);

  // --------------------- Framer Motion Variants ---------------------
  // Fade up animation variant for text sections
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.2, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  // Simple fade transition for other elements
  const fadeTransition = { duration: 1.8, ease: [0.45, 0, 0.55, 1] };

  return (
    <section
      ref={sectionRef}
      className="bg-[var(--color-background)] relative text-[var(--color-text)] py-5 md:py-20 flex flex-col items-center text-center overflow-hidden"
    >
      {/* --------------------- Title Section --------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-3xl mb-2 md:mb-8 lg:max-w-7xl"
      >
        <p className="small-title-text">Performance</p>
        <h2 className="title-text lg:leading-tight leading-snug">
          New dimensions <span className="inline lg:hidden">&nbsp;</span>
          <br className="hidden lg:block" />
          in power.
        </h2>
      </motion.div>

      {/* --------------------- Description Section --------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 0.2 }}
        className="max-w-5xl desc-text-static mb-3 leading-relaxed px-6"
      >
        <p>
          Whether you’re working with intensive graphics or massive media files, 
          iPhone 17 Pro offers blazing-fast performance — with advanced cooling technology. 
          An Apple-designed laser-welded vapor chamber works with the aluminum unibody structure 
          to efficiently move heat away from the A19 Pro chip,
          allowing for even <span className="text-[var(--color-accent)]"> higher sustained performance. </span>
          This breakthrough in thermal management is key to the most powerful iPhone ever created.
        </p>
      </motion.div>

      {/* --------------------- Video / Image Showcase --------------------- */}
      <div className="relative w-full bg-transparent mb-10 flex justify-center items-center overflow-hidden">
        {/* Video playback on desktop */}
        {!isMobile && (
          <motion.video
            ref={videoRef}
            src="/vid/power.mp4"
            muted
            playsInline
            initial={{ opacity: 1 }}
            animate={{ opacity: videoEnded ? 0 : 1 }} // Fade out video when it ends
            transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
            className="w-full absolute opacity-70"
          />
        )}

        {/* Fallback image */}
        <motion.img
          src="/img/power.png"
          alt="Power performance showcase"
          initial={{ opacity: isMobile ? 1 : 0, scale: 1.02 }}
          animate={{
            opacity: videoEnded || isMobile ? 1 : 0, // Show image when video ends or on mobile
            scale: videoEnded || isMobile ? 1 : 1.02, // Slight zoom for video overlay effect
          }}
          transition={{ duration: 1.2, ease: [0.45, 0, 0.55, 1] }}
          className="max-h-full w-4/5 object-contain opacity-90"
        />
      </div>

      {/* --------------------- Bottom Spec Blocks --------------------- */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay: 1.5 }}
        className="max-w-7xl text-[var(--color-text-muted)] flex flex-col sm:flex-row justify-between items-start gap-5 px-5 lg:px-0"
      >
        {/* Spec 1: A19 Pro chip */}
        <div className="flex-1 text-left space-y-4">
          <h2 className="sub-title-text">A19 Pro chip</h2>
          <hr className="mr-3" />
          <p className="desc-text-static px-2">
            The Apple silicon powering iPhone 17 Pro delivers the highest iPhone
            performance ever, ideal for advanced gaming and demanding tasks.
          </p>
        </div>

        {/* Spec 2: Graphics and speed */}
        <div className="flex-1 text-left space-y-4">
          <h2 className="sub-title-text">Graphics and speed</h2>
          <hr className="mr-3" />
          <p className="desc-text-static px-2">
            Paired with an innovative thermal design, the GPU and CPU deliver up to 
            <span className="text-[var(--color-accent)]"> 40 percent better </span>
            sustained performance.
          </p>
        </div>

        {/* Spec 3: Thermal design */}
        <div className="flex-1 text-left space-y-4">
          <h2 className="sub-title-text">Thermal design</h2>
          <hr className="mr-3" />
          <p className="desc-text-static px-2">
            A new vapor chamber cooling system keeps the device cooler under heavy load,
            maintaining peak performance longer.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
