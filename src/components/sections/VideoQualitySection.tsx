"use client";

import { useEffect, useRef, useState } from "react";

/**
 * VideoQualitySection Component
 * --------------------------------------------------
 * Desktop cinematic scroll-driven video showcase.
 * Features:
 * - Sticky video container that scales dynamically as user scrolls
 * - Smooth text fade-out linked to scroll progress
 * - Automatic play/pause depending on viewport visibility
 * - Video freezes on final frame when playback ends
 * - Scroll progress calculation used to animate scale & opacity
 */

export default function VideoQualitySection() {
  const sectionRef = useRef<HTMLDivElement | null>(null); // Reference to entire scrollable section
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference to video for playback control
  const [progress, setProgress] = useState(0); // Scroll progress (0 → 1)
  const [isInView, setIsInView] = useState(false); // Whether section is currently visible

  // --------------------------------------------------
  // HANDLE SCROLL PROGRESS & VISIBILITY
  // --------------------------------------------------
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    // Triggered on every scroll
    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Determine if video area is in comfortable viewing range
      const inView = rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.2;
      setIsInView(inView);

      // Compute scroll progression over entire section height
      const totalScrollable = rect.height - windowHeight;
      const scrollProgress = Math.min(Math.max(-rect.top / totalScrollable, 0), 1);
      setProgress(scrollProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initialize on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --------------------------------------------------
  // VIDEO PLAYBACK CONTROL
  // --------------------------------------------------
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Play video when section is in view; restart if ended
    if (isInView) {
      if (video.currentTime === video.duration || video.paused) {
        video.currentTime = 0;
        video.play().catch(() => {}); // Autoplay can be blocked, or interrupted by pause()
      }
    } else {
      video.pause(); // Prevent unnecessary playback offscreen
    }

    // Freeze video on last frame when playback completes
    const handleEnded = () => {
      video.pause();
      video.currentTime = video.duration;
    };

    video.addEventListener("ended", handleEnded);
    return () => video.removeEventListener("ended", handleEnded);
  }, [isInView]);

  // --------------------------------------------------
  // SCROLL-DRIVEN ANIMATIONS
  // --------------------------------------------------

  // Scale video from 1.3 down to 0.5 as user scrolls
  const scaleStart = 1.3;
  const scaleEnd = 0.5;
  const scale = scaleStart - (scaleStart - scaleEnd) * progress;

  // Fade top text completely when scroll progress reaches ~0.3
  const textOpacity = Math.max(1 - progress * 3, 0);

  return (
    <section
      ref={sectionRef}
      id="camera-show-section"
      className="relative h-[200vh] bg-[var(--color-background)]"
    >
      {/* -------------------------------------------------- */}
      {/* Sticky Video Wrapper */}
      {/* Keeps video centered and scaled during scroll */}
      {/* -------------------------------------------------- */}
      <div className="sticky pt-20 top-0 lg:h-[500] xl:h-[750] 2xl:h-[950] w-full flex flex-col items-center justify-center overflow-hidden">
        {/* -------------------------------------------------- */}
        {/* Top Fading Heading */}
        {/* Becomes transparent as the user scrolls down */}
        {/* -------------------------------------------------- */}
        <div
          className="absolute top-30 text-center z-10"
          style={{
            opacity: textOpacity,
            transition: "opacity 0.2s ease-out",
          }}
        >
          <p className="small-title-text">
            Pro video
          </p>
          <h2 className="title-text-static">
            Any more pro and <br /> it would need an agent.
          </h2>
        </div>

        {/* -------------------------------------------------- */}
        {/* Cinematic Video with Scaling Animation */}
        {/* -------------------------------------------------- */}
        <video
          ref={videoRef}
          src="/vid/autoplaVid01.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full mb-20 h-auto object-cover rounded-[100px] xl:rounded-[130px] transition-transform duration-100 ease-out shadow-[0_20px_40px_-10px_var(--color-black)]"
          style={{ transform: `scale(${scale})` }}
        />
      </div>

      {/* -------------------------------------------------- */}
      {/* Bottom Description Appears After Scroll */}
      {/* -------------------------------------------------- */}
      <div className="absolute bottom-0 w-full text-center px-6 ">
        <p className=" desc-text-static max-w-4xl mx-auto leading-relaxed opacity-90">
          From home movies to Hollywood productions, iPhone 17 Pro is up to any
          challenge. With more pro video features than ever — like <span className="text-[var(--color-accent)] ">enhanced video
          stabilization, cinema-grade specs, and compatibility </span> with
          industry-standard workflows — iPhone 17 Pro puts powerful filmmaking
          tools within reach, wherever you need them.
        </p>
      </div>
    </section>
  );
}
