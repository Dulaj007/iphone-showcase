import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

/** 
 * NormalCarouselCameraSection Component
 * --------------------------------------------------
 * A responsive carousel showcasing the iPhone Main camera system.
 * Features:
 * - Horizontal sliding carousel with smooth transition
 * - Clickable slides to navigate
 * - Next/Previous arrow buttons
 * - Dot navigation for quick access to slides
 * - Fully responsive with dynamic aspect ratios
 * - Text with HTML highlighting for key points
 */

const slides = [
  {
    img: "/img/CameraSider/sld1.jpg",
    text: "<span class='text-[var(--text-accent)]'>Low-light photography and Night mode. </span>Capture sharp, detailed, bright images with natural colors, even when it’s dark."
  },
  {
    img: "/img/CameraSider/sld2.jpg",
    text: "<span class='text-[var(--text-accent)]'>All 48MP rear cameras.</span> Pro Fusion cameras capture more detailed images at every zoom range and light level."
  },
  {
    img: "/img/CameraSider/sld3.jpg",
    text: "<span class='text-[var(--text-accent)]'>Ultra Wide camera.</span> Capture powerful perspectives with mesmerizing macro photos and dramatic wide-angle shots."
  },
  {
    img: "/img/CameraSider/sld4.jpg",
    text: "Latest-generation Photographic Styles. Choose from different preset styles, including the <span class='text-[var(--text-accent)]'> new Bright option,</span> to customize the tone, color, and look of your photos."
  },
  {
    img: "/img/CameraSider/sld5.jpg",
    text: "<span class='text-[var(--text-accent)]'>Clean Up.</span> Remove unwanted objects, people, and background distractions from your photos."
  },
];

export default function NormalCarouselCameraSection() {
  // State to track the current active slide
  const [current, setCurrent] = useState(0);

  /** 
   * Navigate to the next slide in the carousel.
   * Loops back to the first slide when reaching the end.
   */
  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  /** 
   * Navigate to the previous slide in the carousel.
   * Loops to the last slide if currently on the first slide.
   */
  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="w-full relative bg-[var(--color-background)] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8 my-10">
        {/* Section Heading */}
        <h2 className="title-text-secondary mb-5 text-left">
          Pro results down to the pixel.
        </h2>

        {/* Slider Container */}
        <div className="relative">
          <motion.div
            // Horizontal flex container for slides with smooth transition
            className="flex transition-transform duration-700 ease-in-out cursor-pointer"
            style={{ transform: `translateX(calc(-${current * 85}%))` }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[80%] md:w-[80%] mx-3 relative"
                // Clicking a slide sets it as the current slide
                onClick={() => setCurrent(index)}
              >
                {/* Image container with responsive aspect ratio */}
                <div className="relative w-full aspect-[3/3] sm:aspect-[4/3]">
                  <Image
                    src={slide.img}
                    alt={`slide-${index}`}
                    fill
                    className="object-cover rounded-3xl shadow-[0_20px_40px_-10px_var(--color-black)]"
                  />
                </div>
                {/* Slide description with HTML highlights */}
                <p
                  className="my-8 mx-5 desc-text-static"
                  dangerouslySetInnerHTML={{ __html: slide.text }}
                />
              </div>
            ))}
          </motion.div>

          {/* Previous Slide Button */}
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute text-2xl right-14 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)] rounded-full w-10 h-10 flex items-center justify-center transition transform duration-300 cursor-pointer"
          >
            ‹
          </button>

          {/* Next Slide Button */}
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute text-2xl right-2 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)] rounded-full w-10 h-10 flex items-center justify-center transition transform duration-300 cursor-pointer"
          >
            ›
          </button>
        </div>

        {/* Dot Navigation */}
        <div className="flex justify-center mt-6 space-x-2">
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
      </div>
    </section>
  );
}
