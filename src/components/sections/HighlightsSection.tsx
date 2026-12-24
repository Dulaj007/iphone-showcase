"use client";

import { useState, useEffect, useRef } from "react";

/**
 * HighlightsSection (Responsive Carousel Component)
 * --------------------------------------------------
 * A fully responsive highlights carousel with advanced features:
 * - Desktop: mix of images and autoplay videos with mobile fallbacks
 * - Mobile: images only for performance
 * - Autoplay triggered only when the carousel is in viewport (IntersectionObserver)
 * - Supports manual navigation via clickable slides and sticky navigation dots
 * - Smooth text transitions and slide animations
 * - Progress bars sync with autoplay timing
 * - Optimized video playback: only active video plays while others pause/reset
 * ----------------------------------------------------
 */

/**
 * Slide interface
 * Represents a single carousel slide
 */
interface Slide {
  id: number;
  type: "image" | "video" | "color"; // Determines media type
  src: string; // Source URL of image or video
  fallback?: string; // Fallback image for videos on mobile
  position: "top" | "bottom" | "center"; // Text overlay position
  content: string; // Slide overlay text
  color?: string; // Optional background color (if no media)
}

/**
 * Desktop slides configuration
 * Combines images and autoplay videos with optional fallback images
 */
const desktopSlides: Slide[] = [
  {
    id: 1,
    type: "image",
    src: "/img/HighlightsSlideImg/slide1Img.jpg",
    position: "top",
    content: "Heat-forged aluminum unibody design for exceptional pro capability.",
  },
  {
    id: 2,
    type: "video",
    src: "/vid/HighlightsSlideVid/slide2vid.mp4",
    fallback: "/img/HighlightsSlideImg/slide2Img.jpg",
    position: "bottom",
    content: "A19 Pro, vapor cooled for lightning-fast performance. Breakthrough battery life.",
  },
  {
    id: 3,
    type: "video",
    src: "/vid/HighlightsSlideVid/slide3vid.mp4",
    fallback: "/img/HighlightsSlideImg/slide3Img.jpg",
    color: "bg-[var(--color-bg-secondary)]",
    position: "top",
    content: "The ultimate pro camera system. All 48MP Fusion rear cameras. And the longest zoom ever on an iPhone.",
  },
  {
    id: 4,
    type: "video",
    src: "/vid/HighlightsSlideVid/slide4vid.mp4",
    fallback: "/img/HighlightsSlideImg/slide4Img.jpg",
    color: "bg-[var(--color-bg-secondary)]",
    position: "top",
    content: "New Center Stage front camera. Flexible ways to frame your shot. Smarter group selfies. And so much more.",
  },
  {
    id: 5,
    type: "image",
    src: "/img/HighlightsSlideImg/slide5Img.jpg",
    color: "bg-[var(--color-bg-secondary)]",
    position: "top",
    content: "iOS 26. New look. Even more magic.",
  },
];

/**
 * Mobile slides configuration
 * Only images for performance and bandwidth optimization
 */
const mobileSlides: Slide[] = [
  { id: 1, type: "image", src: "/img/HighlightsSlideImg/slide1ImgMB.jpg", position: "top", content: "Heat-forged aluminum unibody design for exceptional pro capability." },
  { id: 2, type: "image", src: "/img/HighlightsSlideImg/slide2ImgMB.jpg", position: "top", content: "A19 Pro, vapor cooled for lightning-fast performance." },
  { id: 3, type: "image", src: "/img/HighlightsSlideImg/slide3ImgMB.jpg", position: "top", content: "Ultimate pro camera system. All 48MP Fusion cameras." },
  { id: 4, type: "image", src: "/img/HighlightsSlideImg/slide4ImgMB.jpg", position: "top", content: "New Center Stage front camera. Smarter selfies." },
  { id: 5, type: "image", src: "/img/HighlightsSlideImg/slide5ImgMB.jpg", position: "top", content: "iOS 26. New look. Even more magic." },
];

/**
 * HighlightsSection Component
 * ---------------------------
 * Main responsive carousel component
 * Handles autoplay, video control, slide navigation, progress animation,
 * and dynamic rendering based on screen size (desktop/mobile)
 */
export default function HighlightsSection() {
  /**
   * -------------------------
   * State declarations
   * -------------------------
   */
  const [current, setCurrent] = useState(0); // Index of currently active slide
  const [isPlaying, setIsPlaying] = useState(false); // Autoplay active state
  const [progress, setProgress] = useState(0); // Slide progress for progress bar
  const [videoEnded, setVideoEnded] = useState(false); // Track if current video finished
  const [isMobile, setIsMobile] = useState(false); // Detect screen size for responsive behavior
  const [textVisible, setTextVisible] = useState(true); // Fade-in/out animation for slide text
  const [isVisible, setIsVisible] = useState(false); // Visibility in viewport for IntersectionObserver

  /**
   * -------------------------
   * Refs
   * -------------------------
   */
  const intervalRef = useRef<NodeJS.Timeout | null>(null); // Reference to autoplay interval
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]); // References for each slide video element
  const carouselRef = useRef<HTMLDivElement | null>(null); // Carousel wrapper reference

  const slides = isMobile ? mobileSlides : desktopSlides; // Dynamic slide set based on screen size

  /**
   * -------------------------
   * Handle mobile screen detection
   * -------------------------
   * Updates 'isMobile' state whenever window is resized
   */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Initialize on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /**
   * -------------------------
   * IntersectionObserver
   * -------------------------
   * Plays autoplay only when carousel is visible in viewport
   * Improves performance by preventing off-screen playback
   */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setIsPlaying(true);
        } else {
          setIsVisible(false);
          setIsPlaying(false);
        }
      },
      { threshold: 0.3 }
    );

    if (carouselRef.current) observer.observe(carouselRef.current);
    return () => {
      if (carouselRef.current) observer.unobserve(carouselRef.current);
    };
  }, []);

  /**
   * -------------------------
   * Autoplay Interval
   * -------------------------
   * Automatically transitions to next slide every 30 seconds
   * Resets progress bar and videoEnded state
   */
  useEffect(() => {
    if (isPlaying && isVisible) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setProgress(0);
        setVideoEnded(false);
      }, 30000); // 30s per slide
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, isVisible, slides.length]);

  /**
   * -------------------------
   * Progress Animation
   * -------------------------
   * Animates the progress bar smoothly based on autoplay interval
   * Uses requestAnimationFrame for high-performance, frame-synced animation
   */
  useEffect(() => {
    let frame: number;
    let start: number | null = null;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const percent = Math.min((elapsed / 30000) * 100, 100);
      setProgress(percent);
      if (percent < 100 && isPlaying && isVisible)
        frame = requestAnimationFrame(animate);
    };

    setProgress(0);
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [current, isPlaying, isVisible]);

  /**
   * -------------------------
   * Video Control
   * -------------------------
   * Plays current video slide (desktop only) and pauses/reset all others
   * Ensures only one video plays at a time to optimize performance
   * Also triggers quick fade-out/fade-in for slide text transitions
   */
  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === current && slides[index].type === "video" && !isMobile) {
        video.currentTime = 0;
        video.play().catch(() => {}); // ignore autoplay errors
      } else {
        video.pause();
        video.currentTime = 0;
      }
    });

    // Quick fade animation for smooth text transitions
    setTextVisible(false);
    const timeout = setTimeout(() => setTextVisible(true), 100);
    return () => clearTimeout(timeout);
  }, [current, isMobile, slides]);

  /**
   * -------------------------
   * Manual Slide Navigation
   * -------------------------
   * Allows users to navigate slides by clicking navigation dots or adjacent slides
   */
  const goToSlide = (index: number) => {
    setCurrent(index);
    setProgress(0);
    setVideoEnded(false);
  };

  /**
   * -------------------------
   * Render JSX
   * -------------------------
   */
  return (
    <div
      ref={carouselRef}
      className="relative w-full min-h-auto sm:min-h-auto sm:py-15 bg-[var(--color-surface)]"
    >
      {/* Title */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 pt-10">
        <h1 className="secondary-title-text text-center sm:text-left ">
          Get the highlights.
        </h1>
      </div>

      {/* Navigation dots */}
      <div className="sticky top-[90%] z-50">
        <div className="relative left-1/2 -translate-x-1/2 flex justify-center items-center z-50 pb-5 sm:p-0">
          <div className="flex gap-2 sm:gap-3 p-3 sm:p-5 backdrop-blur-sm bg-[var(--color-accent)]/20 rounded-4xl mx-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                aria-label={`Go to highlight ${i + 1}`}
                aria-current={i === current}
                className={`relative h-2 rounded-full overflow-hidden transition-all duration-700 px-1 sm:px-2 ${
                  i === current
                    ? "w-10 sm:w-16 bg-[var(--color-white)]/70"
                    : "w-2 bg-[var(--color-white)]/80"
                }`}
              >
                {/* Progress bar */}
                {i === current && (
                  <span
                    className="absolute top-0 left-0 h-full bg-[var(--color-foreground)]"
                    style={{ width: `${progress}%` }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Play/Pause button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause highlights" : "Play highlights"}
            className="w-6 h-6 flex items-center justify-center rounded-full border border-transparent p-4 sm:p-6 backdrop-blur-sm bg-[var(--color-accent)]/20 
            text-[var(--text-primary)] hover:bg-[var(--color-accent)]/40 transition"
          >
            {isPlaying ? (
              <div className="flex gap-0.5 sm:gap-1">
                <span className="w-1 sm:w-1 h-3 sm:h-3 bg-[var(--color-foreground)]"></span>
                <span className="w-1 sm:w-1 h-3 sm:h-3 bg-[var(--color-foreground)]"></span>
              </div>
            ) : (
              <div className="ml-0.5 w-0 h-0 border-t-[5px] border-b-[5px] border-l-[8px] sm:border-t-[6px] sm:border-b-[6px] sm:border-l-[10px] border-t-transparent border-b-transparent 
              border-l-[var(--color-text)]"></div>
            )}
          </button>
        </div>
      </div>

      {/* Slides */}
      <div className="relative  overflow-hidden pb-20">
        <div
          className="flex items-center  transition-transform duration-[900ms] ease-in-out z-20"
          style={{
            transform: isMobile
              ? `translateX(calc(-${current * 95}vw + 2vw))`
              : `translateX(calc(-${current * 70}vw + 13vw))`,
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              onClick={() => {
                if (!isMobile) {
                  if (i === current + 1 || i === current - 1) {
                    setCurrent(i);
                    setProgress(0);
                    setVideoEnded(false);
                  }
                }
              }}
              className={`relative shadow-[0_20px_40px_-10px_var(--color-black)] flex-shrink-0 cursor-pointer ${
                isMobile ? "w-[90vw] h-[50vh]" : "w-[70vw] h-[70vh]"
              } mx-2 sm:mx-4 rounded-3xl overflow-hidden flex items-center justify-center  text-2xl font-bold ${
                slide.color || "bg-[var(--color-black)]"
              }`}
            >
              {/* Background media */}
              {slide.type === "image" && (
                <img
                  src={slide.src}
                  alt=""
                  className="absolute  inset-0 w-full h-full object-cover"
                />
              )}
              {slide.type === "video" && (
                <>
                  {!isMobile && !videoEnded ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={slide.src}
                      muted
                      playsInline
                      onEnded={() => setVideoEnded(true)}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={slide.fallback}
                      alt="Fallback"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                </>
              )}

              {/* Slide text */}
              <div
                className={`absolute text-center px-2 sm:px-6 text-base sm:text-[1.2rem] md:text-[1.8rem] 
                  font-medium transition-all duration-700 ease-out transform ${
                  textVisible && i === current
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                } ${
                  slide.position === "top"
                    ? "top-10 px-4 sm:px-10 xl:px-20"
                    : slide.position === "bottom"
                    ? "bottom-6 sm:bottom-10 px-6 sm:px-10 xl:px-65"
                    : "inset-0 flex items-center justify-center"
                }`}
              >
                <p className="max-w-[95%] sm:max-w-[100%] text-[var(--color-white)] drop-shadow-[0_0_10px_rgba(0,0,0,0.6)] leading-snug sm:leading-normal">
                  {slide.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
