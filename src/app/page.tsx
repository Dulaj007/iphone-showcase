"use client"; // This file is a client-side React component (Next.js 13+ feature)

// React imports
import { useRef, useEffect, useState } from "react";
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
const FONT_MOBILE = 0.3;

// 3D Hero position constants for different devices
const POSITION_DESKTOP: [number, number, number] = [0, 0.2, -3];
const POSITION_TABLET: [number, number, number] = [0, -0.1, -3];
const POSITION_MOBILE: [number, number, number] = [0, -0.2, -3];

// ✅ Register GSAP plugin globally
gsap.registerPlugin(ScrollTrigger);

/**
 * HomePage Component
 * ---------------------------------------------------
 * This is the main page component that renders the iPhone landing page.
 * It includes smooth scrolling, GSAP scroll-triggered animations,
 * responsive Hero section, dynamic loading for heavy components,
 * FPS monitoring with Stats.js, and theme management.
 */
export default function HomePage() {
  const statsRef = useRef<Stats | null>(null); // Ref to store Stats.js instance
const { progress } = useProgress();

  const [heroLoaded, setHeroLoaded] = useState(false);
 
  const [THEME_COLOR, setThemeColor] = useState<typeof ORANGE_COLOR | typeof LIGHT_COLOR>(ORANGE_COLOR); // Current theme color

  /**
   * useMediaQuery Hook
   * ---------------------------------------------------
   * Custom hook to detect responsive breakpoints using media queries
   */
  function useMediaQuery(query: string) {
    const getMatches = () => {
      if (typeof window !== "undefined") {
        return window.matchMedia(query).matches;
      }
      return false;
    };

    const [matches, setMatches] = useState(getMatches);

    useEffect(() => {
      const media = window.matchMedia(query);
      const listener = (e: MediaQueryListEvent) => setMatches(e.matches);

      setMatches(media.matches);
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }, [query]);

    return matches;
  }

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

    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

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

    ScrollTrigger.addEventListener("refresh", () => lenis.resize());
    ScrollTrigger.refresh();

    return () => {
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
    statsRef.current = stats;

    const animate = () => {
      stats.begin();
      stats.end();
      requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    return () => {
      document.body.removeChild(stats.dom);
    };
  }, []);

  /**
   * Responsive Hero section values
   * ---------------------------------------------------
   * Determines font size and 3D position based on device
   */
  function useHeroValues() {
    const isTablet = useMediaQuery(" (max-width: 1224px)");
    const isDesktop = useMediaQuery("(min-width: 1224px)");
    const isMobile = useMediaQuery("(max-width: 768px)");

    let FONT_VALUE = FONT_MOBILE;
    let POSITION_VALUE = POSITION_MOBILE;

    if (isDesktop) {
      FONT_VALUE = FONT_DESKTOP;
      POSITION_VALUE = POSITION_DESKTOP;
    } else if (isTablet) {
      FONT_VALUE = FONT_TABLET;
      POSITION_VALUE = POSITION_TABLET;
    } else if (isMobile) {
      FONT_VALUE = FONT_MOBILE;
      POSITION_VALUE = POSITION_MOBILE;
    }

    return { FONT_VALUE, POSITION_VALUE };
  }

  const { FONT_VALUE, POSITION_VALUE } = useHeroValues();

  /**
   * HeroMobile Component
   * ---------------------------------------------------
   * Displays GlowHeroSection only for mobile devices
   */
  function HeroMobile() {
    const [mounted, setMounted] = useState(false);
    const isMobile = useMediaQuery("(max-width: 768px)");

    useEffect(() => {
      setMounted(true);
    }, []);

    if (!mounted || !isMobile) return null;

    return <GlowHeroSection
  progress={progress}
  isLoaded={fullyLoaded}
  onLoaded={() => setHeroLoaded(true)}
/>
;
  }

  /**
   * IntroductionHome Component
   * ---------------------------------------------------
   * Renders IntroductionSection only on non-mobile devices
   */
  function IntroductionHome() {
    const [mounted, setMounted] = useState(false);
    const isMobile = useMediaQuery("(min-width: 768px)");

    useEffect(() => {
      setMounted(true);
    }, []);

    if (!mounted || !isMobile) return null;

    return <IntroductionSection />;
  }

  /**
   * VideoQualityHome Component
   * ---------------------------------------------------
   * Renders either VideoQualitySection or VideoQualityMobileSection
   * depending on device width
   */
  function VideoQualityHome() {
    const [mounted, setMounted] = useState(false);
    const isMobile = useMediaQuery("(min-width: 768px)");

    useEffect(() => {
      setMounted(true);
    }, []);

    if (!mounted || !isMobile) return <VideoQualityMobileSection />;

    return <VideoQualitySection />;
  }

  /**
   * Main render
   */
  const fullyLoaded = progress === 100 && heroLoaded;
  return (
    <>
  
    <SplashScreen progress={progress} isLoaded={fullyLoaded} />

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
        <HeroMobile />
        <HeroCanvas
          fontSize={FONT_VALUE}
          themeColor={THEME_COLOR}
          positionValue={POSITION_VALUE}
          onLoaded={() => setHeroLoaded(true)}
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
    </main> </>
  );
}
