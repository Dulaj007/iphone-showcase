import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * CameraZoomSection Component
 * -------------------------------------------------- 
 * Type Definition: ZoomOption
 * Defines the structure for each zoom option, including:
 *  - label: Display text for UI
 *  - value: Unique identifier for internal comparison
 *  - imagePath: Reference to the zoom preview image
 *  - zoomLevel: Text representing zoom magnification
 * -------------------------------------------------- */
type ZoomOption = {
  label: string;       // Descriptive name shown in buttons
  value: string;       // Internal unique key representing zoom
  imagePath: string;   // URL to zoom preview image
  zoomLevel: string;   // Human‑readable zoom indicator
};

/* =========================================================
   Zoom Options Configuration
   ---------------------------------------------------------
   Each option represents a camera focal length and includes
   the corresponding preview image and zoom ratio label.
   ========================================================= */
const zoomOptions: ZoomOption[] = [
  { label: '200 mm', value: '200mm', imagePath: '/img/zoom/200mm__c8kya18imsqe_large.jpg', zoomLevel: '8x' },
  { label: '100 mm', value: '100mm', imagePath: '/img/zoom/100mm__cykxcenbhvue_large.jpg', zoomLevel: '4x' },
  { label: '48 mm', value: '48mm', imagePath: '/img/zoom/48mm__bmrwps1q6w76_large.jpg', zoomLevel: '2x' },
  { label: '35 mm', value: '35mm', imagePath: '/img/zoom/35mm__k375wbkrjp2e_large.jpg', zoomLevel: '1.5x' },
  { label: '28 mm', value: '28mm', imagePath: '/img/zoom/28mm__fylmxo06jq6i_large.jpg', zoomLevel: '1.2x' },
  { label: '24 mm', value: '24mm', imagePath: '/img/zoom/24mm__e54cxtdkdrwy_large.jpg', zoomLevel: '1x' },
  { label: '13 mm', value: '13mm', imagePath: '/img/zoom/13mm__dzafu9h1kaye_large.jpg', zoomLevel: '0.5x' },
  { label: 'Macro', value: 'macro', imagePath: '/img/zoom/macro__bb7oud7ri2o2_large.jpg', zoomLevel: 'Macro' },
];

/* =========================================================
   Initial Zoom Selection
   ---------------------------------------------------------
   The component defaults to the first zoom option.
   ========================================================= */
const initialZoom = zoomOptions[0];

/* =========================================================
   CameraZoomSection Component
   ---------------------------------------------------------
   A complete interactive zoom showcase with:
    - Fade transition images
    - Scrollable mobile zoom selector
    - Animated active states using Framer Motion
   ========================================================= */
export default function CameraZoomSection() {
  // Current selected zoom option
  const [currentZoom, setCurrentZoom] = useState<ZoomOption>(initialZoom);

  // Previous zoom option used for cross‑fade animation
  const [previousZoom, setPreviousZoom] = useState<ZoomOption | null>(null);

  // Tracks whether fade animation is in progress
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Ref used to control horizontal scrolling for mobile UI
  const scrollRef = useRef<HTMLDivElement>(null);

  /* =========================================================
     Handle Zoom Change
     ---------------------------------------------------------
     - Prevents redundant state updates
     - Saves previous zoom for fade animation
     - Triggers fade transition
     ========================================================= */
  const handleZoomChange = useCallback(
    (newZoom: ZoomOption) => {
      if (newZoom.value === currentZoom.value) return; // Ignore if already active

      setPreviousZoom(currentZoom); // Store previous image for fade‑out
      setCurrentZoom(newZoom);      // Apply new zoom
      setIsTransitioning(true);     // Enable animation state
    },
    [currentZoom]
  );

  /* =========================================================
     Transition Cleanup
     ---------------------------------------------------------
     Ensures old images are removed after fade animation
     to prevent stacking in the DOM.
     ========================================================= */
  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setPreviousZoom(null);
        setIsTransitioning(false);
      }, 800); // Duration matches animation

      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  // Extract text for the zoom level indicator
  const zoomLevelText = currentZoom.zoomLevel;

  /* =========================================================
     Scroll Controls (Mobile)
     ---------------------------------------------------------
     Allows smooth horizontal navigation of zoom buttons.
     ========================================================= */
  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -100, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 100, behavior: 'smooth' });
  };

  return (
    <section className="flex relative h-auto items-center justify-center bg-[var(--color-background)]">
      <div className="relative w-full max-w-5xl sm:mt-20 flex flex-col items-center justify-between">

        {/* =====================================================
           Image Display Section
           -----------------------------------------------------
           Displays the current zoom image and cross‑fades
           the previous one using Framer Motion.
           ===================================================== */}
        <div className="relative w-[90%] sm:w-[85%] md:w-[80%] h-[40vh] sm:h-[65vh] md:h-[70vh] overflow-hidden mb-10 rounded-2xl shadow-[0_20px_40px_-10px_var(--color-black)]">
          {/* Base (current) image */}
          <Image
            key={currentZoom.imagePath + '_base'}
            src={currentZoom.imagePath}
            alt={`Preview at ${currentZoom.label}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
            className="object-cover object-right"
            priority
          />

          {/* Fade‑out image overlay */}
          {previousZoom && (
            <motion.div
              key={previousZoom.imagePath + '_fadeout'}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <Image
                src={previousZoom.imagePath}
                alt={`Preview at ${previousZoom.label}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1000px"
                className="object-cover object-right"
                priority
              />
            </motion.div>
          )}
        </div>

        {/* =====================================================
           Zoom Button Section
           -----------------------------------------------------
           Renders zoom buttons for both desktop (static row)
           and mobile (scrollable).
           Includes animated active highlight background.
           ===================================================== */}
        <div className="relative text-center w-full max-w-3xl">

          {/* Desktop Zoom Selector */}
          <div className="hidden md:flex relative bg-[var(--color-surface-alt)] rounded-full p-1.5 backdrop-blur-md shadow-[0_20px_40px_-10px_var(--color-black)] justify-center">
            {/* Sliding active background */}
            <motion.div
              layoutId="active-bg"
              className="absolute  top-1 left-1 bottom-1 bg-[var(--color-white)] rounded-full shadow-lg"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              style={{ width: `${100 / zoomOptions.length}%` }}
              animate={{
                x: zoomOptions.findIndex((z) => z.value === currentZoom.value) * 95,
              }}
            />

            {/* Zoom buttons */}
            <div className="relative flex space-x-4 ">
              {zoomOptions.map((option) => {
                const isActive = currentZoom.value === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleZoomChange(option)}
                    className={`relative px-3 py-1 text-sm font-medium rounded-full transition-all duration-300 min-w-[80px]
                      ${isActive ? 'text-[var(--color-black)]' : 'text-[var(--color-accent)]/70 hover:text-[var(--color-accent)]'}`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Scrollable Zoom Selector */}
          <div className="flex md:hidden items-center justify-center px-3 w-full">
            {/* Scroll left button */}
            <button
              onClick={scrollLeft}
              aria-label="Show previous zoom levels"
              className="text-[var(--color-accent)]/70 hover:text-[var(--color-accent)] transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Scroll container */}
            <div
              ref={scrollRef}
              className="relative flex overflow-x-hidden bg-[var(--color-surface-alt)] rounded-full p-1.5 backdrop-blur-md shadow-[0_20px_40px_-10px_var(--color-black)] mx-2"
              style={{ scrollBehavior: 'smooth' }}
            >
              {/* Active indicator background */}
              <motion.div
                layoutId="active-bg-mobile"
                className="absolute top-1 left-1 bottom-1 bg-[var(--color-white)] rounded-full shadow-lg"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ width: 78 }}
                animate={{
                  x: zoomOptions.findIndex((z) => z.value === currentZoom.value) * 86,
                }}
              />

              {/* Zoom buttons */}
              {zoomOptions.map((option) => {
                const isActive = currentZoom.value === option.value;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleZoomChange(option)}
                    className={`relative z-10 flex-shrink-0 px-3 py-1 text-sm font-medium rounded-full min-w-[80px] mx-0.5
                      ${isActive ? 'text-[var(--color-black)]' : 'text-[var(--color-accent)]/70 hover:text-[var(--color-accent)]'}`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {/* Scroll right button */}
            <button
              onClick={scrollRight}
              aria-label="Show more zoom levels"
              className="text-[var(--color-accent)]/70 hover:text-[var(--color-accent)] transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Zoom level text */}
          <div className="mt-8 text-[var(--text-primary)]/80 text-base font-medium">
            {zoomLevelText}
          </div>
        </div>
      </div>
    </section>
  );
}
