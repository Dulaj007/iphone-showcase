// --------------------------------------------------
// VideoQualityMobileSection Component
// --------------------------------------------------
// A fully responsive mobile-optimized section designed to demonstrate
// professional video playback behavior. The component:
// - Automatically plays the video when the section enters the viewport.
// - Pauses the video when scrolled out of view.
// - Resets playback to the first frame whenever it re-enters view.
// - Freezes playback on the final frame instead of looping.
// - Serves as a fallback for desktop devices if the desktop-specific
//   video section fails to load.
// Uses IntersectionObserver for efficient viewport detection and avoids
// unnecessary rerenders by utilizing refs.
//---------------------------------------------------

import { useEffect, useRef, useState } from "react";

export default function VideoQualityMobileSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null); // Reference to entire section used for viewport tracking
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference to the video element for playback control
  const [isInView, setIsInView] = useState(false); // Tracks whether the section is visible in the viewport

  // --------------------------------------------------
  // INTERSECTION OBSERVER — Detect when section is visible
  // --------------------------------------------------
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return; // Safety check to prevent null access on initial render

    // Observer callback to update visibility state
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      const entry = entries[0];
      setIsInView(entry.isIntersecting); // Update state based on intersection
    };

    // Configure observer: triggers when 90% of the section is visible
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.9,
    });

    observer.observe(section); // Start observing the section
    return () => observer.disconnect(); // Cleanup to avoid memory leaks
  }, []);

  // --------------------------------------------------
  // VIDEO PLAYBACK CONTROL — Play, Pause, Freeze
  // --------------------------------------------------
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      video.currentTime = 0; // Restart from beginning whenever re-entering
      video.play().catch(() => {}); // Autoplay can be blocked, or interrupted by pause()
    } else {
      video.pause(); // Pause when out of view to save resources
    }

    // Handler to freeze video on final frame instead of looping
    const handleEnded = () => {
      video.pause(); // Ensure video remains paused once finished
    };

    video.addEventListener("ended", handleEnded);
    return () => {
      video.removeEventListener("ended", handleEnded); // Cleanup listener
    };
  }, [isInView]); // Trigger this effect each time visibility changes

  // --------------------------------------------------
  // COMPONENT UI — Layout, Content, and Video Frame
  // --------------------------------------------------
  return (
    <section
      ref={sectionRef}
      className="py-16 relative px-4 md:px-12 bg-[var(--color-background)] text-[var(--color-white)]"
    >
      <div className="flex flex-col items-center">
        {/* -------------------------------------------------- */}
        {/* Section Heading */}
        {/* Provides a concise title and supporting description */}
        {/* -------------------------------------------------- */}
        <div className="text-center mb-6">
          <p className="title-text">
            Pro video
          </p>
          <h2 className="desc-text">
            Any more pro and <br /> it would need an agent.
          </h2>
        </div>

        {/* -------------------------------------------------- */}
        {/* Video Display */}
        {/* Autoplays based on viewport visibility and freezes at end */}
        {/* -------------------------------------------------- */}
        <video
          ref={videoRef}
          src="/vid/autoplaVid01.mp4"
          muted // Ensures autoplay works across browsers
          playsInline // Prevents iOS from forcing fullscreen
          preload="auto" // Improves start performance by preloading data
          className="w-full h-auto object-cover mb-6 rounded-4xl shadow-[0_20px_40px_-10px_var(--color-black)]"
        />

        {/* -------------------------------------------------- */}
        {/* Supporting Description */}
        {/* Reinforces professional filmmaking capabilities */}
        {/* -------------------------------------------------- */}
        <div className="text-center max-w-3xl">
          <p className="desc-text-static">
            From home movies to Hollywood productions, iPhone 17 Pro is up to any
            challenge. With more pro video features than ever — like <span className="text-[var(--color-accent)] ">enhanced video
            stabilization, cinema-grade specs, and compatibility</span>  with
            industry-standard workflows — iPhone 17 Pro puts powerful filmmaking
            tools within reach, wherever you need them.
          </p>
        </div>
      </div>
    </section>
  );
}