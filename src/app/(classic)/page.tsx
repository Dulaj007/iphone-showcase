"use client"; // This file is a client-side React component (Next.js 13+ feature)

// React imports
import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Third-party libraries
import Lenis from "@studio-freight/lenis"; // Smooth scrolling library
import { gsap } from "gsap"; // Animation library
import { ScrollTrigger } from "gsap/ScrollTrigger"; // GSAP plugin for scroll-based animations
import Stats from "stats.js"; // FPS and performance monitoring

// 🧩 Sections import
// These are React components representing different sections of the page
import IntroductionSection from "@/components/sections/IntroductionSection";
import HighlightsSection from "@/components/sections/HighlightsSection";
import AluminumunibodySection from "@/components/sections/AluminumunibodySection";
import CloserLookSection from "@/components/3d/CloserLookSection";
import NormalCarouselNewLookSection from "@/components/sections/NormalCarouselNewLookSection";
import BuyInfoSection from "@/components/sections/BuyInfoSection";
import EnvironmentSection from "@/components/sections/EnvironmentSection";
import CameraZoomSection from "@/components/sections/CameraZoomSection";
import AccessoriesSection from "@/components/sections/AccessoriesSection";
import MainCameraSection from "@/components/sections/MainCameraSection";
import VideoQualitySection from "@/components/sections/VideoQualitySection";
import VideoQualityMobileSection from "@/components/sections/VideoQualityMobileSection";
import NormalCarouselCameraSection from "@/components/sections/NormalCarouselCameraSection";
import CameraResSection from "@/components/sections/CameraResSection";
import SelfieCameraSection from "@/components/sections/SelfieCameraSection";
import PowerSection from "@/components/sections/PowerSection";
import BatteryLifeSection from "@/components/sections/BatteryLifeSection";
import AllOnIphoneSection from "@/components/sections/AllOnIphoneSection";
import NormalCarouselVideoSection from "@/components/sections/NormalCarouselVideoSection";
import PerformanceCompareSection from "@/components/sections/PerformanceCompareSection";
import WorthUpgradeSection from "@/components/sections/WorthUpgradeSection";

// Custom hooks and partial components
import Navbar from "@/components/partials/navBar";
import SplashScreen from "@/components/splashscreen/SplashScreen";
import useMediaQuery from "@/components/hooks/useMediaQuery";
import { useProgress } from "@react-three/drei";

// ✅ Lazy-loaded heavy components
// These components are dynamically imported for performance optimization (no SSR)
const HeroCanvas = dynamic(() => import("@/components/3d/HeroCanvas"), { ssr: false });
const GlowHeroSection = dynamic(() => import("@/components/sections/GlowHeroSection"), { ssr: false });
const Starfield = dynamic(() => import("@/components/bg/Starfield"), { ssr: false });

// ✅ Constants for styling and positioning
const ORANGE_COLOR = "#C05D24"; // Dark mode primary color
const LIGHT_COLOR = "#cccccc"; // Light mode primary color

// Font size constants for different devices
const FONT_DESKTOP = 1.4;
const FONT_TABLET = 0.7;

// 3D Hero position constants for different devices
const POSITION_DESKTOP: [number, number, number] = [0, 0.2, -3];
const POSITION_TABLET: [number, number, number] = [0, -0.1, -3];

// ✅ Register GSAP plugin globally
gsap.registerPlugin(ScrollTrigger);

/*
 * The helpers below live outside HomePage on purpose. A component declared inside
 * another component is a new type on every render, so React would unmount and
 * rebuild it each time the page state changes (loading progress, theme toggle).
 */

/**
 * useHeroValues Hook
 * ---------------------------------------------------
 * Picks the 3D hero font size and position for the current screen width.
 * There are no phone values, because HeroCanvas renders nothing on phones.
 */
function useHeroValues() {
  const isDesktop = useMediaQuery("(min-width: 1224px)");

  return isDesktop
    ? { fontSize: FONT_DESKTOP, position: POSITION_DESKTOP }
    : { fontSize: FONT_TABLET, position: POSITION_TABLET };
}

type HeroMobileProps = {
  progress: number;     // Loading progress (0 → 100)
  isLoaded: boolean;    // True once the hero is ready to be shown
  onLoaded: () => void; // Called when the mobile hero becomes visible
};

/**
 * HeroMobile Component
 * ---------------------------------------------------
 * Displays GlowHeroSection only on mobile devices.
 */
function HeroMobile(props: HeroMobileProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return isMobile ? <GlowHeroSection {...props} /> : null;
}

/**
 * IntroductionHome Component
 * ---------------------------------------------------
 * Renders IntroductionSection only on non-mobile devices.
 */
function IntroductionHome() {
  const isLargeScreen = useMediaQuery("(min-width: 768px)");
  return isLargeScreen ? <IntroductionSection /> : null;
}

/**
 * VideoQualityHome Component
 * ---------------------------------------------------
 * Renders the desktop or the mobile version of the video section.
 */
function VideoQualityHome() {
  const isLargeScreen = useMediaQuery("(min-width: 768px)");
  return isLargeScreen ? <VideoQualitySection /> : <VideoQualityMobileSection />;
}

/**
 * HomePage Component
 * ---------------------------------------------------
 * This is the main page component that renders the iPhone landing page.
 * It includes smooth scrolling, GSAP scroll-triggered animations,
 * responsive Hero section, dynamic loading for heavy components,
 * FPS monitoring with Stats.js, and theme management.
 */
export default function HomePage() {
  const { progress } = useProgress(); // 3D asset loading progress (0 → 100)
  const [heroLoaded, setHeroLoaded] = useState(false); // True once the hero has rendered
  const [themeColor, setThemeColor] = useState<typeof ORANGE_COLOR | typeof LIGHT_COLOR>(ORANGE_COLOR); // Current theme color

  const { fontSize, position } = useHeroValues();
  const fullyLoaded = progress === 100 && heroLoaded;

  // Stable reference, so effects that depend on it do not run on every render
  const handleHeroLoaded = useCallback(() => setHeroLoaded(true), []);

  /**
   * Smooth scrolling setup with Lenis
   * ---------------------------------------------------
   * Uses requestAnimationFrame to update smooth scrolling.
   * ScrollTrigger is synchronized with Lenis for GSAP scroll animations.
   */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      lerp: 0.1,
    });

    let frameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    // ScrollTrigger scroller proxy for Lenis
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value?: number) {
        if (typeof value === "number") lenis.scrollTo(value);
        else return lenis.scroll?.value ?? window.scrollY;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
    });

    // Named handler, so the same function can be removed on unmount
    const handleRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", handleRefresh);
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(frameId);
      ScrollTrigger.removeEventListener("refresh", handleRefresh);
      lenis.destroy();
      ScrollTrigger.killAll();
    };
  }, []);

  /**
   * Stats.js FPS monitor setup
   * ---------------------------------------------------
   * Tracks performance and FPS in real-time.
   */
  useEffect(() => {
    const stats = new Stats();
    stats.showPanel(0); // 0 = FPS panel
    stats.dom.style.position = "fixed";
    stats.dom.style.top = "0px";
    stats.dom.style.left = "0px";
    stats.dom.style.zIndex = "9999";
    document.body.appendChild(stats.dom);

    let frameId = 0;
    const animate = () => {
      stats.begin();
      stats.end();
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.removeChild(stats.dom);
    };
  }, []);

  /**
   * Main render
   */
  return (
    <>
    <SplashScreen progress={progress} isLoaded={fullyLoaded} />

    {/* Hidden until the hero is ready, so nothing flashes behind the splash screen */}
    <main className={`relative ${heroLoaded ? "opacity-100" : "opacity-0"}`}>
      {/* Navbar with theme toggle */}
      <Navbar
        onToggleColor={() => {
          setThemeColor((prev) => (prev === LIGHT_COLOR ? ORANGE_COLOR : LIGHT_COLOR));
        }}
      />

      {/* Background starfield */}
      <Starfield />

      {/* Hero Section */}
      <section id="hero" className="relative w-full">
        <HeroMobile progress={progress} isLoaded={fullyLoaded} onLoaded={handleHeroLoaded} />
        <HeroCanvas
          fontSize={fontSize}
          themeColor={themeColor}
          positionValue={position}
          onLoaded={handleHeroLoaded}
        />
      </section>

      {/* Page Sections */}
      <section className="w-full bg-transparent">
        <IntroductionHome />
      </section>

      <HighlightsSection />
      <AluminumunibodySection />
      <CloserLookSection />
      <MainCameraSection />
      <CameraZoomSection />
      <CameraResSection />
      <NormalCarouselCameraSection />
      <SelfieCameraSection />
      <VideoQualityHome />
      <NormalCarouselVideoSection />
      <PowerSection />
      <BatteryLifeSection />
      <PerformanceCompareSection />
      <AllOnIphoneSection />
      <NormalCarouselNewLookSection />
      <WorthUpgradeSection />
      <AccessoriesSection />
      <BuyInfoSection />
      <EnvironmentSection />
    </main>
    </>
  );
}
