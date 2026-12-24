"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows, Html } from "@react-three/drei";
import { KeyboardEvent, Suspense, useState, useRef, useEffect } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { useMemo } from "react";
/**
 * CloserLookSection Component
 * --------------------------------------------------
 * This component renders an interactive 3D iPhone showcase section.
 * Features include:
 * - 3D model rendering with rotation and zoom disabled on mobile.
 * - Color selection that updates the 3D model dynamically.
 * - Expandable feature panels (Colors, Aluminum Unibody, Vapor Chamber, etc.).
 * - Responsive design for both desktop and mobile screens.
 * - Clicking outside panels collapses them for a cleaner UI.
 */


/**
 * PhoneModel Component
 * --------------------------------------------------
 * Loads a GLTF 3D model of the iPhone and ensures proper cleanup of
 * geometries and materials to prevent memory leaks when component unmounts.
 * 
 * Props:
 * - modelPath: string → path to the GLTF model to load.
 */
export function PhoneModel({ modelPath }: { modelPath: string }) {
  // Load model once (cached globally by Three.js)
  const gltf = useLoader(GLTFLoader, modelPath);

  // Clone scene so we don't modify or dispose the cached version
  const clonedScene = useMemo(() => gltf.scene.clone(true), [gltf]);

  return (
    <primitive
      object={clonedScene}
      scale={12}
      position={[0, 0, 0]}
      rotation={[0, Math.PI, 0]}
    />
  );
}


// Panels that can be opened. Only one is open at a time.
type PanelName = "colors" | "aluminum" | "vapor" | "Shield" | "display" | "Camera" | "Action";

/**
 * LoadingSpinner Component
 * --------------------------------------------------
 * Renders a spinning loader inside the 3D canvas while the model is loading.
 * Uses <Html> from drei to overlay HTML content inside the Canvas.
 */
function LoadingSpinner() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-t-transparent border-white rounded-full animate-spin" />
        <p className="mt-3 text- text-sm">Loading iPhone…</p>
      </div>
    </Html>
  );
}


/**
 * useMediaQuery Hook
 * --------------------------------------------------
 * Custom React hook to detect media query changes (e.g., desktop vs mobile).
 * Returns a boolean indicating whether the media query currently matches.
 */
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const listener = () => setMatches(media.matches);
    listener(); // Set initial state on mount
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}


/**
 * CloserLookSection Main Component
 * --------------------------------------------------
 * Renders the full interactive iPhone showcase section including:
 * - 3D model display with OrbitControls.
 * - Responsive UI panels for different iPhone features.
 * - Expandable information panels with animated transitions.
 */
export default function CloserLookSection() {
  // SVG Icon for expanding panels
  const PlusCircleIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="195 435 30 30"
      className="w-10 h-10 fill-current text-[var(--color-accent)]/80"
    >
      <path d="M214.55,449 L217.7,449 L217.7,451 L214.55,451 L214.55,454 L212.45,454 L212.45,451 L209.3,451 L209.3,449 L212.45,449 L212.45,446 L214.55,446 L214.55,449 Z M213.5,458 C208.86845,458 205.1,454.411 205.1,450 C205.1,445.589 208.86845,442 213.5,442 C218.13155,442 221.9,445.589 221.9,450 C221.9,454.411 218.13155,458 213.5,458 L213.5,458 Z M213.5,440 C207.70085,440 203,444.477 203,450 C203,455.523 207.70085,460 213.5,460 C219.29915,460 224,455.523 224,450 C224,444.477 219.29915,440 213.5,440 L213.5,440 Z" />
    </svg>
  );

  // State management
  const [model, setModel] = useState("/models/iphone17org.glb"); // Current 3D model path
  const [expandedSection, setExpandedSection] = useState<PanelName | null>(null); // Expanded panel
  const [selectedColor, setSelectedColor] = useState<"white" | "orange">("orange"); // Currently selected color
  const [isMobile, setIsMobile] = useState(false); // Mobile screen detection

  // Refs for panels (for outside click detection)
  const panelRef = useRef<HTMLDivElement>(null);


  // Detect desktop vs mobile using media query
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close panel when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setExpandedSection(null); // Collapse any expanded section
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /**
   * Props that make a panel title work like a button for keyboard and screen
   * reader users. Mouse clicks are handled by the panel around the title.
   */
  const panelTitleProps = (name: PanelName) => ({
    role: "button",
    tabIndex: 0,
    "aria-expanded": expandedSection === name,
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault(); // Space would scroll the page
      setExpandedSection(expandedSection === name ? null : name);
    },
  });

  // Function to handle color selection and update 3D model
  const handleColorChange = (color: "white" | "orange") => {
    if (color === "white") {
      setModel("/models/iphone17.glb");
      setSelectedColor("white");
    } else {
      setModel("/models/iphone17org.glb");
      setSelectedColor("orange");
    }
  };

  // Display name for selected color
  const colorName = selectedColor === "orange" ? "Cosmic Orange" : "Silver";

  // Mapping of feature sections to their image paths
  const panelImages: Record<string, string> = {
    aluminum: "/img/CloserLook/Aluminum_unibody.png",
    vapor: "/img/CloserLook/Vapor_chamber.png",
    camera: "/img/CloserLook/camera_control.png",
    shield: "/img/CloserLook/Ceramic_Shield.png",
    display: "/img/CloserLook/Immersive_pro_display.png",
    action: "/img/CloserLook/action_button.png",
  };

  return (
    <section className="relative space-y-8 h-auto w-screen md:h-screen 
     bg-gradient-to-b from-[var(--color-background)]  via-[var(--color-background)]/30 to-transparent
    overflow-hidden">
      {/* Section title */}
      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 pt-10">
        <h1 className="secondary-title-text text-center sm:text-left ">
          Take a closer look.
        </h1>
      </div>

      {/* Main container */}
      <div className="flex items-center justify-center">
        <div className="relative flex flex-col md:flex-row-reverse items-center justify-center 
                        bg-[var(--color-surface)] backdrop-blur-xl border border-white/10
                        rounded-3xl shadow-2xl shadow-black/30 h-auto w-[90%] md:h-[80vh] 
                        max-w-7xl overflow-hidden mb-10">

          
          {/* 3D Model Display */}
          <div className="relative w-full md:w-2/3 h-[50vh] lg:h-full">
            <AnimatePresence mode="wait">
              {(isDesktop ? expandedSection === null || expandedSection === "colors" : true) ? (
                <motion.div
                  key="model"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="relative w-full h-full"
                >
                  {isDesktop ? (
                    <Canvas
                      camera={{ position: [2, 0, 3.5], fov: 40 }}
                      shadows
                      gl={{ antialias: true }}
                      onCreated={({ gl, scene }) => {
                        return () => {
                          gl.dispose();
                          scene.traverse((child: THREE.Object3D) => {
                            if ((child as THREE.Mesh).isMesh) {
                              const mesh = child as THREE.Mesh;
                              mesh.geometry?.dispose();
                              if (Array.isArray(mesh.material)) {
                                (mesh.material as THREE.Material[]).forEach((m) => m.dispose());
                              } else {
                                (mesh.material as THREE.Material).dispose();
                              }
                            }
                          });
                        };
                      }}
                    >
                      <Suspense fallback={<LoadingSpinner />}>
                        <ambientLight intensity={0.7} />
                        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
                        <spotLight position={[-5, 10, 5]} angle={0.3} intensity={1.1} penumbra={1} castShadow />
                        <PhoneModel modelPath={model} />
                        <Environment preset="studio" />
                        <ContactShadows position={[0, -1.05, 0]} opacity={0.4} scale={5} blur={2} far={4} />
                        <OrbitControls
                          enablePan={false}
                          enableZoom={false}
                          enableRotate={!isMobile}
                          autoRotate
                          autoRotateSpeed={1.2}
                          minPolarAngle={0}
                          maxPolarAngle={Math.PI}
                        />
                      </Suspense>
                    </Canvas>
                  ) : (
                    <Image
                      src="/img/buyImg2.png"
                      alt="iPhone preview"
                      fill
                      className="object-contain"
                    />
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={expandedSection}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  {expandedSection && (
                    <Image
                      src={panelImages[expandedSection.toLowerCase()]}
                      alt={expandedSection}
                      fill
                      className="object-cover"
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>


          {/* Feature Info Panels */}
          <div className="relative flex flex-col justify-center w-full md:w-1/3 h-auto lg:h-full py-8 z-20">
            <div className="relative pb-5 md:absolute w-full px-3 lg:left-5 xl:left-20 z-20 md:w-[30%] h-full flex flex-col justify-center gap-4">
              
              {/* COLORS Section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70 rounded-4xl cursor-pointer px-4 py-2 shadow-md shadow-white/10"
                onClick={() => setExpandedSection(expandedSection === "colors" ? null : "colors")}
                animate={{
                  width: expandedSection === "colors" ? (isDesktop ? "24rem" : "100%") : "10rem",
                }}
                transition={{ type: "spring", stiffness: 200, damping: 30 }}
              >
                <motion.h2 {...panelTitleProps("colors")} layout="position">
                  <div className="flex gap-2 pt-1 closerLook-title">
                    <div
                      className={`w-6 h-6 md:w-7 md:h-7 mb-1 rounded-full ${
                        selectedColor === "white" ? "bg-[var(--color-white)]" : "bg-[var(--color-primary)]"
                      } border border-[var(--color-white)]/30`}
                    />
                    Colors
                  </div>
                </motion.h2>

                {expandedSection === "colors" && (
                  <motion.div className="pt-2 pl-3 closerLook-dec inline-block">
                    Choose from three bold finishes. iPhone 17 Pro shown in <b>{colorName}</b>.
                    <div className="flex gap-2 mt-2 pl-5">
                      <button
                        aria-label="Silver"
                        aria-pressed={selectedColor === "white"}
                        className="w-5 h-5 md:w-7 md:h-7 bg-[var(--color-white)] rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleColorChange("white");
                        }}
                      />
                      <button
                        aria-label="Cosmic Orange"
                        aria-pressed={selectedColor === "orange"}
                        className="w-5 h-5 md:w-7 md:h-7 bg-[var(--color-primary)] rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleColorChange("orange");
                        }}
                      />
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* ALUMINUM Section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70 rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() => setExpandedSection(expandedSection === "aluminum" ? null : "aluminum")}
                animate={{
                  width: expandedSection === "aluminum" ? (isDesktop ? "38rem" : "100%") : "16rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2 {...panelTitleProps("aluminum")} layout="position" className="flex items-center gap-2 closerLook-title">
                  {PlusCircleIcon} Aluminum Unibody
                </motion.h2>
                {expandedSection === "aluminum" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    Optimized for performance and battery. Aluminum alloy is remarkably light and has exceptional thermal conductivity.
                  </motion.div>
                )}
              </motion.div>

              {/* VAPOR Chamber Section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70 rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() => setExpandedSection(expandedSection === "vapor" ? null : "vapor")}
                animate={{
                  width: expandedSection === "vapor" ? (isDesktop ? "44rem" : "100%") : "14rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2 {...panelTitleProps("vapor")} layout="position" className="flex items-center gap-2 closerLook-title">
                  {PlusCircleIcon} Vapor chamber
                </motion.h2>
                {expandedSection === "vapor" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    Deionized water sealed inside moves heat away from the A19 Pro chip, allowing for even higher sustained performance.
                  </motion.div>
                )}
              </motion.div>

              {/* CERAMIC SHIELD section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70
                          rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() =>
                  setExpandedSection(expandedSection === "Shield" ? null : "Shield")
                }
                animate={{
                  width:
                    expandedSection === "Shield"
                      ? isDesktop
                        ? "40rem"
                        : "100%"
                      : "14rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2
                  {...panelTitleProps("Shield")}
                  layout="position"
                  className="flex items-center gap-2 closerLook-title"
                >
                  {PlusCircleIcon}
                  Ceramic Shield
                </motion.h2>

                {expandedSection === "Shield" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    Protects the back of iPhone 17 Pro, making it 4x more resistant to cracks. New Ceramic Shield 2 on the front has 3x better scratch resistance.
                  </motion.div>
                )}
              </motion.div>

              {/* IMMERSIVE PRO DISPLAY section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30 backdrop-blur-md border-2 border-[var(--color-border)]/70
                          rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() =>
                  setExpandedSection(expandedSection === "display" ? null : "display")
                }
                animate={{
                  width:
                    expandedSection === "display"
                      ? isDesktop
                        ? "44rem"
                        : "100%"
                      : "18rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2
                  {...panelTitleProps("display")}
                  layout="position"
                  className="flex items-center gap-2 closerLook-title"
                >
                  {PlusCircleIcon}
                  Immersive Pro Display
                </motion.h2>

                {expandedSection === "display" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    Our best‑ever 6.3‑inch and 6.9‑inch Super Retina XDR displays. Brighter, better anti‑reflection, ProMotion up to 120Hz.
                  </motion.div>
                )}
              </motion.div>

              {/* CAMERA CONTROL section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70
                          rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() =>
                  setExpandedSection(expandedSection === "Camera" ? null : "Camera")
                }
                animate={{
                  width:
                    expandedSection === "Camera"
                      ? isDesktop
                        ? "42rem"
                        : "100%"
                      : "14rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2
                  {...panelTitleProps("Camera")}
                  layout="position"
                  className="flex items-center gap-2 closerLook-title"
                >
                  {PlusCircleIcon}
                  Camera Control
                </motion.h2>

                {expandedSection === "Camera" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    Instantly take a photo, record video, adjust settings, and more. So you never miss a moment.
                  </motion.div>
                )}
              </motion.div>

              {/* ACTION BUTTON section */}
              <motion.div
                layout
                className="bg-[var(--color-background)]/30  backdrop-blur-md border-2 border-[var(--color-border)]/70
                          rounded-4xl cursor-pointer py-2 px-2 shadow-md shadow-white/10"
                onClick={() =>
                  setExpandedSection(expandedSection === "Action" ? null : "Action")
                }
                animate={{
                  width:
                    expandedSection === "Action"
                      ? isDesktop
                        ? "40rem"
                        : "100%"
                      : "13rem",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <motion.h2
                  {...panelTitleProps("Action")}
                  layout="position"
                  className="flex items-center gap-2 closerLook-title"
                >
                  {PlusCircleIcon}
                  Action Button
                </motion.h2>

                {expandedSection === "Action" && (
                  <motion.div className="closerLook-dec pl-6 pb-2 tracking-normal inline-block mt-1">
                    A customizable fast track to your favorite feature. Long press to launch the action you want — Silent mode, Translation, Shortcuts, and more.
                  </motion.div>
                )}
              </motion.div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
