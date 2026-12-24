"use client";

import Lottie from "lottie-react";
import { CSSProperties, useEffect, useState } from "react";

type ScrollIndicatorProps = {
  className: string;    // Position and stacking, which differ per hero
  style: CSSProperties; // Size and opacity of the animation
};

/**
 * ScrollIndicator Component
 * ------------------------------------------------------
 * Lottie animation that tells the visitor to scroll down.
 * It fades out once the page is scrolled more than 20px.
 * Shared by HeroCanvas (desktop) and GlowHeroSection (mobile).
 */
export default function ScrollIndicator({ className, style }: ScrollIndicatorProps) {
  const [visible, setVisible] = useState(true);
  const [animationData, setAnimationData] = useState<object | null>(null);

  // Load the animation file. The indicator is only decoration, so if the
  // request fails (or is aborted on unmount) it is simply not shown.
  useEffect(() => {
    const controller = new AbortController();
    fetch("/json/scroll-down-2.json", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch(() => {});

    return () => controller.abort();
  }, []);

  // Update visibility at most once per frame while scrolling
  useEffect(() => {
    let frameId = 0;
    const handleScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        setVisible(window.scrollY <= 20);
        frameId = 0;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frameId);
    };
  }, []);

  if (!animationData) return null;

  return (
    <div
      className={`${className} left-1/2 -translate-x-1/2 transition-opacity duration-700 ease-in-out ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <Lottie animationData={animationData} loop autoplay style={style} />
    </div>
  );
}
