"use client";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { useEffect, useRef, useState } from "react";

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

  /* Canvas Ref */
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /**
   * Optimized Glow Canvas Animation
   * Lightweight + Mobile Friendly
   */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    let t = 0;
    let frameId = 0;

    // Less waves on mobile
    let pathCount = w < 768 ? 5 : 8;

    // Skip pixels for performance
    const step = w < 600 ? 3 : 1;

    // Mobile-friendly glow strength
    const glow = w < 600 ? 12 : 30;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const bgColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-background")
        .trim();

      // background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, bgColor);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Glow waves
      ctx.shadowBlur = glow;
      ctx.shadowColor = "#ff7300";
      ctx.lineWidth = 2;

      for (let i = 0; i < pathCount; i++) {
        const offset = i * 60;

        ctx.beginPath();
        ctx.strokeStyle = "rgba(255,140,58,0.8)";

        for (let x = 0; x < w; x += step) {
          const y =
            h * 0.2 +
            offset +
            Math.sin(x * 0.004 + t * 0.01 + i) * 25 +
            Math.cos((x + i * 80) * 0.003 - t * 0.015) * 40;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      t += 1;
      frameId = requestAnimationFrame(draw);
    };

    draw();

    // Resize handler (throttled)
    let resizeTimeout: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;

        pathCount = w < 768 ? 4 : 8;
      }, 150);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  /**
   * Scroll Indicator (Optimized)
   */
  function ScrollIndicator() {
    const [visible, setVisible] = useState(true);
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
      fetch("/json/scroll-down-2.json")
        .then((res) => res.json())
        .then((data) => setAnimationData(data));

      let ticking = false;
      const handleScroll = () => {
        if (!ticking) {
          requestAnimationFrame(() => {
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
        className={`absolute bottom-1 left-1/2 -translate-x-1/2 z-[10] transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <Lottie
          animationData={animationData}
          loop
          autoplay
          style={{ width: 180, height: 320, opacity: 0.55 }}
        />
      </div>
    );
  }

  return (
    <div id="mobile" className="relative w-full h-screen overflow-hidden text-[var(--color-text)]">
      {/* Glow Canvas */}
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full" />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-[var(--color-black)] mix-blend-overlay"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-[20] flex flex-col items-center justify-center h-full px-4 text-center">

        {/* Optimized image */}
        <img
          src="/img/iphonealum.png"
          alt="iPhone 17 Pro"
          loading="lazy"
          decoding="async"
          className="block w-5/6 md:w-3/6 lg:w-2/6"
        />

        {/* Card */}
        <div
          className="space-y-1 backdrop-blur-xl bg-[var(--color-white)]/2 rounded-4xl p-6 sm:p-12 shadow-2xl max-w-8xl"
          style={{
            perspective: "1200px",
            boxShadow: "0 25px 40px rgba(0,0,0,0.4)",
          }}
        >
          <div style={{ transform: "rotateX(15deg) rotateY(-5deg)" }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="title-text-static"
            >
              iPhone&nbsp;17&nbsp;Pro
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="desc-text-static"
            >
              Power beyond imagination. Designed for the future with exceptional performance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-2 flex flex-row gap-4 justify-center items-center"
            >
              <button className="px-8 py-2 white-static-btn mt-3">Explore</button>
              <button className="px-8 py-2 mt-3 gradient-orange-btn bg-gradient-animate relative">
                Buy
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1 }}
              className="mt-4 text-[var(--color-white)]/90 text-sm"
            >
              From $1099 or $45.79/mo. for 24 mo.
            </motion.p>
          </div>
        </div>
      </div>

      {/* Mobile-only scroll indicator */}
      <div className="sm:hidden">
        <ScrollIndicator />
      </div>
    </div>
  );
}
