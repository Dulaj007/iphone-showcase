import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

/** 
 * ============================================================
 * NormalCarouselVideoSection Component
 * ============================================================
 * Description:
 * A fully responsive and interactive carousel designed to showcase
 * the videography capabilities of the iPhone 17 Pro.
 *
 * This component supports:
 * - Desktop & mobile responsive behavior
 * - Dynamic slide width measurement for precise desktop positioning
 * - Smooth animated transitions powered by Framer Motion
 * - Touch-friendly mobile sliding behavior
 * - Navigation dots + next/prev buttons
 * - Rich HTML captions rendered safely using dangerouslySetInnerHTML
 * 
 * Architectural Notes:
 * --------------------
 * - Desktop uses pixel-based translation for perfect alignment.
 * - Mobile uses percentage-based translation for fluid swiping.
 * - Slide widths are measured with refs to ensure correct offsets.
 * - Layout adapts instantly on window resize.
 *
 * ============================================================
 */

const slides = [
  {
    img: "/img/VideoSider/vsl1.jpg",
    text: "<span class='text-[var(--text-accent)]'>ProRes RAW.</span> iPhone 17 Pro is the first smartphone to support this <span class='text-[var(--text-accent)]'>industry-leading Apple-developed video codec,</span> which offers the highest level of control and quality.",
    width: "70vh",
    height: "90%",
  },
  {
    img: "/img/VideoSider/vsl2.jpg",
    text: "<span class='text-[var(--text-accent)]'>Pro workflows. </span> Support for a wider color gamut with Apple Log 2, broadcast frame rates, and recording open gate.",
    width: "75vh",
    height: "90%",
  },
  {
    img: "/img/VideoSider/vsl3.jpg",
    text: "<span class='text-[var(--text-accent)]'>Genlock and timecode support.</span> Allows superprecise video synchronization, which is useful for content creators and Hollywood productions alike. Supported via the new Blackmagic Camera ProDock.",
    width: "100%",
    height: "90%",
  },
  {
    img: "/img/VideoSider/vsl4.jpg",
    text: "<span class='text-[var(--text-accent)]'>4K 120 fps Dolby Vision.</span> Adds stunning cinematic quality with a combination of high resolution and higher frame rates.",
    width: "70vh",
    height: "65vh",
  },
];

export default function NormalCarouselVideoSection() {
  /** Current active slide index (used for transform offset + highlighting UI). */
  const [current, setCurrent] = useState(0);

  /** Tracks whether the viewport is mobile (<768px). Adjusts layout behavior. */
  const [isMobile, setIsMobile] = useState(false);

  /** Stores measured widths of desktop slides for accurate translation offsets. */
  const [slideWidths, setSlideWidths] = useState<number[]>([]);

  /** Refs used to capture DOM element width of each slide. */
  const slideRefs = useRef<HTMLDivElement[]>([]);

  /**
   * Handles responsive logic by watching viewport width.
   * Runs on mount and updates on every window resize.
   */
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Initialize state on component mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /**
   * Measures slide widths for desktop layout.
   * Uses refs to calculate pixel-based offsets for each slide.
   * Only runs in desktop mode (isMobile === false).
   *
   * Slides are sized in vh and %, so they are measured again when the window
   * is resized. Otherwise the carousel would stop at outdated positions.
   */
  useEffect(() => {
    if (isMobile) return;

    const measureSlides = () =>
      setSlideWidths(slideRefs.current.map((el) => el?.offsetWidth || 0));

    measureSlides();
    window.addEventListener("resize", measureSlides);
    return () => window.removeEventListener("resize", measureSlides);
  }, [isMobile]);

  /** Navigate forward to next slide (wraps around at end). */
  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  /** Navigate backward to previous slide (wraps around from start). */
  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  /**
   * Computes the horizontal translation (in px) for the desktop layout.
   * Uses the measured slide widths plus the margins between them.
   * Mobile does not need this, it moves 98% per slide.
   */
  const getTranslateX = () => {
    // Wait for widths to be fully measured
    if (!slideWidths.length) return 0;

    // Margin used between slides (derived from first slide width * 3%)
    const margin = (slideRefs.current[0]?.offsetWidth || 0) * 0.03;

    // Sum widths up to the current slide, including outer margins
    return slideWidths.slice(0, current).reduce((total, w) => total + w + margin * 2, 0);
  };

  return (
    <section className="w-full relative bg-[var(--color-background)] text-[var(--color-text)] py-5 sm:py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8 my-10">
        
        {/* Title Placeholder (intentionally unused but kept for layout consistency) */}
        <h2 className="title-text text-left ">
          {/* Not Used */}
        </h2>

        {/* Main Carousel Container */}
        <div className="relative">
          <motion.div
            className="flex transition-transform duration-700 ease-in-out cursor-pointer"
            style={{
              // Applies transform dynamically based on device type
              transform: isMobile
                ? `translateX(-${current * 98}%)`
                : `translateX(-${getTranslateX()}px)`,
            }}
          >
            {/* Slide Loop — Renders each slide with its image + caption */}
            {slides.map((slide, index) => (
              <div
                key={index}
                ref={(el) => {
                  slideRefs.current[index] = el!;
                }}
                className={`flex-shrink-0 mx-[1.5%] rounded-3xl relative ${
                  isMobile ? "w-[85vw]" : ""
                }`}
                // Desktop slides use dynamic pixel width from slide config
                style={!isMobile ? { width: slide.width } : {}}
                onClick={() => setCurrent(index)} // Clicking a slide activates it
              >
                {/* ===========================
                    Image Section
                   =========================== */}
                <div
                  className="relative w-full"
                  style={{ height: isMobile ? "70vw" : slide.height }}
                >
                  <Image
                    src={slide.img}
                    alt={`slide-${index}`}
                    fill
                    className="object-cover rounded-3xl shadow-[0_20px_40px_-10px_var(--color-black)]"
                  />
                </div>

                {/* ===========================
                    Slide Text / Caption
                   =========================== */}
                <p
                  className="my-8 mx-5 desc-text-static leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: slide.text }}
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Pagination Dots — Indicates current slide */}
        <div className="flex transform -translate-y-1/2 sm:mt-30 justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={current === index}
              className={`w-3 h-3 cursor-pointer rounded-full transition ${
                current === index
                  ? "bg-[var(--color-accent)] scale-135"
                  : "bg-[var(--color-foreground)]/30 scale-100"
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows — Prev & Next buttons */}
        <div className="absolute right-[5%] sm:right-[15%] flex flex-row gap-2">
          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="transform -translate-y-1/2 text-2xl right-14 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)]
             rounded-full w-10 h-10 flex items-center justify-center z-20"
            aria-label="Previous slide"
          >
            ‹
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="transform -translate-y-1/2 text-2xl right-14 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)]
             rounded-full w-10 h-10 flex items-center justify-center z-20"
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
