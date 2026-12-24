import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

/**
 * NormalCarouselNewLookSection Component
 * --------------------------------------------------
 * A responsive, smooth-scrolling carousel showcasing iOS 26 features.
 *
 * Key Characteristics:
 * - Uses Framer Motion for soft sliding transitions
 * - Fully responsive slide widths (mobile vs. desktop)
 * - Manual navigation using Previous / Next buttons
 * - Clickable slides to jump to a specific item
 * - Designed for dark theme UIs using custom CSS variables
 */

/** 
 * Slides Array
 * --------------------------------------------------------------------
 * Stores image paths and text (with accents using HTML spans).
 * Text is rendered using `dangerouslySetInnerHTML` to preserve styling.
 * --------------------------------------------------------------------
 */
const slides = [
  {
    img: "/img/newLook/si01.jpg",
    text: "<span class='text-[var(--text-accent)]'>Liquid Glass.</span> The new iOS design reflects and refracts what’s beneath it in real time, dynamically adapting to your content across apps and devices."
  },
  {
    img: "/img/newLook/si02.jpg",
    text: "<span class='text-[var(--text-accent)]'>A more vibrant Lock Screen. </span>The time dynamically adapts to your photo wallpaper and notifications, keeping your subject in view. When you move your iPhone, your photo comes to life with a new 3D effect."
  },
  {
    img: "/img/newLook/si03.jpg",
    text: "<span class='text-[var(--text-accent)]'>Call Screening.</span> Automatically answers unknown callers. Once they share their name and reason for calling, your phone rings and you decide if you want to pick up."
  },
  {
    img: "/img/newLook/si04.jpg",
    text: "<span class='text-[var(--text-accent)]'>Hold Assist.</span> Keeps your spot in line while you wait for a live agent and notifies you when they’re ready."
  },
  {
    img: "/img/newLook/si05.jpg",
    text: "<span class='text-[var(--text-accent)]'>Polls in Messages. </span>Create a poll and let everyone in the conversation contribute and watch as the votes come in"
  },
];

export default function NormalCarouselNewLookSection() {
  /** 
   * The index of the currently active slide.
   * Used to calculate horizontal translation in the slider.
   */
  const [current, setCurrent] = useState(0);

  /**
   * Width of each slide expressed as a percentage.
   * This ensures slides scale based on the viewport size.
   * - 70% width on mobile
   * - 30% width on tablets/desktops
   */
  const [slideWidth, setSlideWidth] = useState(70);

  /**
   * Responsive Behavior
   * ----------------------------------------------------------------
   * Adjust slide width depending on viewport width.
   * This hook listens for window resize events and recalculates
   * width values to keep layout consistent.
   * ----------------------------------------------------------------
   */
  useEffect(() => {
    const updateSlideWidth = () => {
      if (window.innerWidth >= 768) {
        setSlideWidth(30); // Desktop / tablet width
      } else {
        setSlideWidth(70); // Mobile width
      }
    };

    updateSlideWidth();                          // Initial calculation
    window.addEventListener("resize", updateSlideWidth);

    return () => window.removeEventListener("resize", updateSlideWidth);
  }, []);

  /**
   * Move to the next slide.
   * Wraps around using modulo to create an infinite loop.
   */
  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  /**
   * Move to the previous slide.
   * Adds slides.length before modulo to avoid negative indexes.
   */
  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="w-full relative bg-[var(--color-background)] text-[var(--color-primary)] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-8 my-10">

        {/* -----------------------------------------------------------
         * Section Heading
         * Introduces the carousel with a themed title reflecting iOS 26.
         * ----------------------------------------------------------- */}
        <h2 className="title-text-secondary mb-8 text-left">
          iOS 26. New look.<br />
          Even more magic.
        </h2>

        {/* -----------------------------------------------------------
         * Slider Container
         * Holds the sliding track and navigation buttons.
         * ----------------------------------------------------------- */}
        <div className="relative">

          {/* -----------------------------------------------------------
           * Slider Track
           * A flex container that shifts horizontally based on index.
           *
           * transform: translateX(calc(-{index * (slideWidth + margin)}%))
           * ----------------------------------------------------------- */}
          <motion.div
            className="flex transition-transform duration-700 ease-in-out cursor-pointer"
            style={{
              transform: `translateX(calc(-${current * (slideWidth + 3)}%))`,
            }}
          >
            {slides.map((slide, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[70%] md:w-[30%] mx-[1.5%] relative"
                onClick={() => setCurrent(index)} // allow quick jump to slides
              >
                {/* ----------------------- Image Container ----------------------- */}
               <div className="relative w-full aspect-[2.5/3]">
                <Image
                  src={slide.img}
                  alt={`slide-${index}`}
                  fill
                  sizes="(max-width: 767px) 70vw, 30vw"
                  className="object-cover rounded-3xl shadow-[0_20px_40px_-10px_var(--color-black)]"
                />
              </div>

                {/* ----------------------- Slide Description ----------------------- */}
                <p
                  className="my-8 mx-5 desc-text-static"
                  dangerouslySetInnerHTML={{ __html: slide.text }}
                />
              </div>
            ))}
          </motion.div>

          {/* -----------------------------------------------------------
           * Navigation Buttons
           * Positioned on the right side of the slider.
           * Allow manual slide control.
           * ----------------------------------------------------------- */}
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute text-2xl right-14 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)] rounded-full w-10 h-10 flex items-center justify-center"
          >
            ‹
          </button>

          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute text-2xl right-2 bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/40 text-[var(--color-accent)]
            rounded-full w-10 h-10 flex items-center justify-center"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
