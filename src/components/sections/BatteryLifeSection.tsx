import React from "react";
import Image from "next/image";

/** 
 * BatteryLifeSection Component
 * --------------------------------------------------
 * Purpose:
 *  - Highlights battery life and fast charging features of the iPhone 17 series.
 *  - Presents hero section with key text overlay and a background image.
 *  - Provides detailed battery statistics in a responsive layout.
 * 
 * Features:
 *  - Top hero section with descriptive title and paragraph.
 *  - Optimized background image using Next.js Image for performance.
 *  - Bottom stats section with three highlighted metrics:
 *      1. iPhone 17 Pro video playback hours.
 *      2. iPhone 17 Pro Max video playback hours.
 *      3. Fast charging performance.
 *  - Fully responsive for mobile and desktop with flex and translate utilities.
 *  - Uses CSS variables for theme consistency (dark/light mode support).
 */
export default function BatteryLifeSection() {
  return (
    <section className="relative flex flex-col bg-[var(--color-background)] py-30">
      {/* ---------- Top Section with Image ---------- */}
      <div className="relative w-full flex flex-col items-start justify-center md:justify-start">
        
        {/* ---------- Text Content Overlay ---------- */}
        <div
          className="
           z-10 max-w-4xl px-6
           mt-28 md:mt-24
           text-left 
           lg:translate-x-[12%] xl:translate-x-[18%]
           lg:translate-y-[20%] xl:translate-y-[18%]
          "
        >
          {/* Hero Title */}
          <h2 className="title-text leading-tight text-white">
            Battery life. <br />
            All-time high.
          </h2>

          {/* Hero Description */}
          <p className="desc-text leading-relaxed max-w-2xl text-white/90">
            The new internal design creates significant additional room for battery capacity,
            giving iPhone 17 Pro Max the <span className="text-[var(--color-accent)]">best-ever iPhone
            battery life,</span> and up to 4 more hours per full charge compared to iPhone 15 Pro Max.
            From extended video playback to after-hours work, it’s always ready for overtime.
          </p>
        </div>

        {/* ---------- Background Image ---------- */}
        <Image
          src="/img/batterySection.png"
          alt="Battery Section Background"
          width={2620}      // Original image width for proper aspect ratio
          height={1080}     // Original image height for proper aspect ratio
          className="w-full h-auto object-contain"
          priority           // High priority loading for hero image
        />
      </div>

      {/* ---------- Bottom Stats Section ---------- */}
      <div
        className="
          relative z-10 flex flex-col md:flex-row items-center
          md:items-start justify-center text-center 
          md:text-left gap-10 md:gap-20 py-12 px-6 md:px-20 
          md:-translate-x-[4%] lg:-translate-x-[8%]
          
        "
      >
        {/* ---------- iPhone 17 Pro ---------- */}
        <div className="flex flex-col items-center md:items-start">
          <p className="desc-text mb-1">Up to</p>
          <h3 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)]">
            33 hours
          </h3>
          <p className="desc-text mt-2">
            video playback on <br /> iPhone 17 Pro
          </p>
        </div>

        {/* ---------- iPhone 17 Pro Max ---------- */}
        <div className="flex flex-col items-center md:items-start">
          <p className="desc-text mb-1">Up to</p>
          <h3 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)]">
            39 hours
          </h3>
          <p className="desc-text mt-2">
            video playback on <br /> iPhone 17 Pro Max
          </p>
        </div>

        {/* ---------- Fast Charging ---------- */}
        <div className="flex flex-col items-center md:items-start">
          <p className="desc-text mb-1">Up to</p>
          <h3 className="text-3xl sm:text-4xl font-bold text-[var(--color-primary)]">
            50% charge <br /> in 20 minutes
          </h3>
          <p className="desc-text mt-2">
            with high-wattage <br /> power adapter
          </p>
        </div>
      </div>
    </section>
  );
}
