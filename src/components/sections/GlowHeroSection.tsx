"use client";
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import { useEffect, useRef, useState } from 'react';

/**
 * GlowHeroSection
 * ------------------------------------------------------
 * 
 * Mobile-optimized alternative to the 3D iPhone hero section
 * for low-spec devices or fallback on desktops.
 * 
 * Features:
 *  - Animated glowing waves background using <canvas>.
 *  - Subtle black overlay for depth effect.
 *  - Smooth entrance and fade animations using Framer Motion.
 *  - Responsive design with adaptive number of wave paths.
 *  - Scroll indicator implemented via Lottie JSON animation.
 * ------------------------------------------------------
 */

export default function GlowHeroSection({ onLoaded }: { onLoaded?: () => void }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = "/img/iphonealum.png";
    img.onload = () => {
      setLoaded(true);
      onLoaded?.();
    };
  }, [onLoaded]);

/** Ref to the canvas element for dynamic wave drawing */
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /**
   * Canvas initialization and animation setup
   * ------------------------------------------------------
   * Creates full-screen canvas and renders animated glow waves
   * using requestAnimationFrame for smooth performance.
   */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

     /** Canvas width and height */
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let t = 0; // animation frame counter
    let pathCount = w < 768 ? 6 : 9; // number of wave paths based on screen width

     /**
     * draw()
     * ------------------------------------------------------
     * Main animation loop for glow waves.
     * Clears canvas, draws background gradient, and
     * renders multiple oscillating glow paths.
     */
    const draw = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      // Get dynamic background color from CSS variables
      const rootStyles = getComputedStyle(document.documentElement);
      const bgColor = rootStyles.getPropertyValue('--color-background').trim();

      // Draw background gradient: dark base fading to transparent
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, bgColor);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Render multiple glowing curved paths
      for (let i = 0; i < pathCount; i++) {
        ctx.beginPath();
        ctx.lineWidth = 3;
        ctx.shadowBlur = 30;
        ctx.shadowColor = '#ff7300';
        ctx.strokeStyle = 'rgba(255, 140, 58, 0.9)'; 

        const offset = i * 80 + Math.sin(t * 0.00001 + i) * 1;
        for (let x = 0; x < w; x++) {
          const y =
            h / 6 +
            offset +
            Math.sin(x * 0.002 + t * 0.01 + i) * 35 +
            Math.cos((x + i * 100) * 0.004 - t * 0.02) * 50;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      t += 1;
      requestAnimationFrame(draw);
    };

    draw();

    /**
     * handleResize()
     * ------------------------------------------------------
     * Adjusts canvas dimensions and path count
     * when window is resized to maintain responsiveness.
     */
    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      pathCount = w < 768 ? 6 : 10;
      t = 0;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

   /**
   * ScrollIndicator Component
   * ------------------------------------------------------
   * Shows a Lottie animation indicating the user can scroll down.
   * Becomes invisible when the user scrolls past 20px.
   */
function ScrollIndicator() {
  const [visible, setVisible] = useState(true);
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
     // Load Lottie animation JSON
    fetch("/json/scroll-down-2.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data));

    // Optimize scroll handling with requestAnimationFrame
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setVisible(window.scrollY <= 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!animationData) return null;

  return (
    <div
      className={`absolute bottom-1 left-1/2 -translate-x-1/2 z-[10] transition-opacity duration-700 ease-in-out ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <Lottie
        animationData={animationData}
        loop
        autoplay
        style={{ width: 200, height: 350, opacity: 0.5 }}
      />
    </div>
  );
}

  return (
    <div id="mobile" className="relative w-full h-screen overflow-hidden text-[var(--color-text)]">
      {/* === Dynamic Background Canvas === */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" />

      {/* Subtle black overlay for depth */}
      <motion.div
        className="absolute inset-0 bg-[var(--color-black)] mix-blend-overlay"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* === Hero Section Content === */}
      <div className="relative z-[20]  flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-10 text-center">

        {/* Mobile Image (animation removed for optimization) */}
        <img
          src="/img/iphonealum.png"
          alt="iPhone 17 Pro"
          className="block w-5/6 md:w-3/6 lg:w-2/6 2xl:w-2/8"
        />

        {/* Glass Card Container (static for optimization) */}
        <div 
          style={{
            transformStyle: "preserve-3d",
            perspective: "1200px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.5), 0 15px 30px rgba(0,0,0,0.4), 0 10px 20px rgba(0,0,0,0.3)"
          }}
            className=" space-y-1 backdrop-blur-xl bg-[var(--color-white)]/2 rounded-4xl p-6 sm:p-12  shadow-2xl max-w-8xl relative">
        
         <div
          className="glass-card relative"
          style={{
            transform: "rotateX(15deg) rotateY(-5deg)"}}>

          {/* Desktop Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="title-text-static"
          >
            iPhone&nbsp;17&nbsp;Pro
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="desc-text-static"
          >
            Power beyond imagination. Designed for the future with Exceptional performance.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-2 flex flex-row gap-4 justify-center items-center"
          >
            <button className="px-8 py-2 white-static-btn mt-3">
              Explore
            </button>
            <button className="relative px-8 py-2 mt-3 gradient-orange-btn bg-gradient-animate">
              Buy
            </button>
          </motion.div>

          {/* Pricing Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-6 text-[var(--color-white)]/90 text-sm sm:text-base"
          >
            From $1099 or $45.79/mo. for 24 mo.
          </motion.p>
        </div>
      </div>
      </div>

      {/* Scroll Indicator */}
      <div className='sm:hidden '> 
         <ScrollIndicator />
      </div>
    
    </div>
  );
}
