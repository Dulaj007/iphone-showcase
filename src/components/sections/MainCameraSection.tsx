import Image from "next/image";
import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

/**
 * MainCameraSection Component
 * --------------------------------------------------
 * A fully responsive camera showcase section featuring:
 * - Smooth fade-up animations triggered on scroll
 * - A large hero camera image with responsive layout
 * - Highlighted camera stats (optical zoom & megapixels)
 * - A descriptive paragraph explaining the camera system
 *
 * Uses Framer Motion's `useInView` to track when the section
 * enters the viewport and animate elements accordingly.
 */
export default function MainCameraSection() {
  // -------------------------------------------------------
  // Reference to the entire section for scroll visibility
  // -------------------------------------------------------
  const sectionRef = useRef<HTMLDivElement | null>(null);

  /**
   * useInView Hook
   * --------------------------------------------------
   * Tracks whether the section is visible inside viewport.
   * - `once: false` ensures animation repeats on re-entry
   * - `margin: "-10% 0px"` triggers animation slightly early
   */
  const isInView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  /**
   * fadeUpVariant (Framer Motion Variants)
   * --------------------------------------------------
   * Provides animation states for fade-up reveal:
   * - hidden: starting state before entering view
   * - visible: fade + upward movement
   * - exit: fade-out & slight downward shift
   *
   * Duration & easing designed to feel smooth and cinematic.
   */
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 2.5, ease: [0.25, 0.1, 0.25, 1] },
    },
    exit: {
      opacity: 0,
      y: 30,
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="text-[var(--color-white)] py-20 flex flex-col items-center 
                 bg-[var(--color-background)] to-[var(--color-dark-transparent)] 
                 relative overflow-hidden"
    >
      {/* =====================================================
          Section Title
          -----------------------------------------------------
          Animated text titles that fade upward into view.
         ===================================================== */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="text-center mb-10"
      >
        <h3 className="small-title-text ">Cameras</h3>
        <h1 className="title-text">A big zoom forward.</h1>
      </motion.div>

      {/* =====================================================
          Image + Camera Stats Layout
          -----------------------------------------------------
          Displays the main iPhone image on the left (desktop)
          and camera feature statistics on the right.
         ===================================================== */}
      <div className="flex flex-col lg:flex-row items-center w-full relative gap-6 lg:gap-0">
        {/* ---------------------------------------------------
            Device Image
            --------------------------------------------------- */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full lg:w-3/4 relative"
        >
          <div className="overflow-hidden">
            <Image
              src="/img/cmeraWhitePhone.png"
              alt="iPhone Camera"
              width={1200}
              height={800}
              className="
                rounded-lg 
                w-[170%] 
                md:w-[115%] 
                lg:w-[120%] 
                object-cover 
                object-left 
                -translate-x-[40%] 
                md:-translate-x-[30%] 
                lg:-translate-x-[20%]
                transition-all
              "
              priority
            />
          </div>
        </motion.div>

        {/* ---------------------------------------------------
            Camera Feature Statistics
            --------------------------------------------------- */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="lg:w-[35%] lg:-ml-16 text-center lg:text-left 
                     flex flex-col items-center lg:items-start space-y-12"
        >
          {/* Optical Zoom Stat */}
          <div className="flex flex-col items-center lg:items-start">
            <p className="closerLook-title">Up to</p>
            <p className="text-[var(--color-primary)] text-5xl md:text-6xl font-bold leading-snug">
              8x
            </p>
            <p className="closerLook-title font-bold">optical-quality zoom</p>
          </div>

          {/* Megapixel Stat */}
          <div className="flex flex-col items-center lg:items-start">
            <p className="closerLook-title">All</p>
            <p className="text-[var(--color-primary)] text-5xl md:text-6xl font-bold leading-snug">
              48MP
            </p>
            <p className="closerLook-title font-bold">rear cameras</p>
          </div>
        </motion.div>
      </div>

      {/* =====================================================
          Description Text Block
          -----------------------------------------------------
          Cinematic fade-up paragraph describing the camera
          system's innovations and zoom range.
         ===================================================== */}
      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-5xl mt-16 px-5 text-center desc-text-static"
      >
        <p>
          Across the iPhone 17 Pro camera system, you’ll find innovation that
          goes to great lengths. The telephoto features the next generation of
          our tetraprism design and a 56 percent larger sensor. With an
          equivalent 200 mm focal length, the 8x optical-quality zoom makes this
          <span className="text-[var(--color-accent)] font-semibold"> the longest iPhone Telephoto ever</span>
          — offering 16x total optical zoom range. So you can explore an even
          wider range of creative choices and add a longer reach to your
          compositions.
        </p>
      </motion.div>
    </section>
  );
}
