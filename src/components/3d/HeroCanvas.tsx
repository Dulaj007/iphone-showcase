"use client";

import { useThree, Canvas, useFrame, useLoader } from "@react-three/fiber";
import {  Environment, Text } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState } from "react";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useInView } from "react-intersection-observer";
import * as THREE from "three"; 
import { GLTF, RGBELoader } from 'three-stdlib';
import { useGLTF } from "@react-three/drei";
import { useProgress } from "@react-three/drei";
import {  PMREMGenerator } from "three";

// Preload the GLTF model to avoid jank
useGLTF.preload("/models/iphone17org.glb");

/**
 * HeroCanvas Component
 * ------------------------------------------------------
 * This component renders the hero section of the homepage
 * with a fully interactive 3D iPhone scroll animation.
 *
 * Features:
 *  - 3D iPhone model with scroll-driven rotation, scaling, and positioning.
 *  - Animated background text and Apple logo plane.
 *  - Scroll-based Lottie animation indicator.
 *  - Dynamic theme color support.
 *  - Optimized memory management for THREE.js geometries and materials.
 *  - Suspends rendering when the hero section is out of viewport.
 *
 * Libraries:
 *  - React Three Fiber for 3D rendering
 *  - Drei for model and text helpers
 *  - GSAP + ScrollTrigger for scroll animations
 *  - Lottie for scroll indicator animation
 *  - Postprocessing with Bloom for visual polish
 */

// GSAP imports for scroll animations
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React from "react";

// Lottie for scroll indicator animation
import Lottie from "lottie-react";


// Register GSAP ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

// Default scroll animation configuration (reused across components)
const defaultScroll = {
  start: "top top",
  end: "+=1100",
  scrub: 0.8,
};

/**
 * cleanupTimeline
 * ------------------------------------------------------
 * Utility function to safely dispose of a GSAP timeline.
 * Ensures ScrollTrigger is killed and timeline resources freed.
 */
function cleanupTimeline(tl: gsap.core.Timeline) {
  return () => {
    tl.scrollTrigger?.kill();
    tl.kill();
  };
}

// ------------------------
// Reusable Hook: useScrollTrigger
// ------------------------
/**
 * useScrollTrigger
 * ------------------------------------------------------
 * Custom hook to attach GSAP timelines to a scrollable trigger element.
 * Provides automatic cleanup when the component unmounts.
 *
 * @param tlSetup - Callback returning a GSAP timeline or cleanup function
 * @param deps - Dependency array for hook re-execution
 */
function useScrollTrigger(
  tlSetup: (triggerEl: HTMLElement) => gsap.core.Timeline | (() => void),
  deps: React.DependencyList = []
) {
  React.useLayoutEffect(() => {
    const triggerEl = document.getElementById("hero");
    if (!triggerEl) return;

    const result = tlSetup(triggerEl);

    if (result instanceof gsap.core.Timeline) {
      return () => {
        result.scrollTrigger?.kill();
        result.kill();
      };
    }

    if (typeof result === "function") {
      return result;
    }
  }, deps);
}

// ------------------------
// Camera Animator
// ------------------------
/**
 * CameraAnimator
 * ------------------------------------------------------
 * Moves the camera smoothly based on scroll position
 * while always keeping the view centered on the scene origin.
 */
function CameraAnimator() {
  const { camera } = useThree();
  const camRef = useRef(camera);

  // Scroll-driven camera animation
  useScrollTrigger(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.getElementById("hero")!,
        ...defaultScroll,
      },
    });

    // Slide camera along X-axis for cinematic effect
    tl.to(camera.position, {
      x: -3,
      duration: 1,
      ease: "expo.inOut",
    });

    return tl;
  }, [camera]);

  // Keep camera looking at center every frame
  useFrame(() => {
    camRef.current.lookAt(0, 0, 0);
  });

  return null;
}

// ------------------------
// iPhone 3D Model
// ------------------------
/**
 * IPhoneModel
 * ------------------------------------------------------
 * Loads and renders a 3D iPhone model with scroll-driven
 * rotation, scaling, and position adjustments.
 *
 * Handles proper cleanup of geometry and materials.
 */


function IPhoneModel({  }: { onLoaded?: () => void }) {
  const { scene } = useGLTF("/models/iphone17org.glb") as GLTF;
  
  const phoneRef = useRef<THREE.Group>(null!);


  // Quaternions for smooth scroll-driven rotations
  const startQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(-Math.PI / 2, 0, -Math.PI / 2)
  );
  const middleQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler((5 * Math.PI) / 5.5, 0, -Math.PI)
  );
  const endQuat = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(Math.PI / 2, 0, Math.PI / 2)
  );
  // Apply material tweaks once
  useEffect(() => {
    if (!phoneRef.current) return;

    phoneRef.current.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;

        if (mat) {
          mat.metalness = 0.4;           // More metal-like but not chrome
          mat.roughness = 0.17;           // Softer reflections (less shiny hotspot)
          mat.envMapIntensity = 0.22;     // Much softer HDRI reflections 🌙
          mat.needsUpdate = true;         // Ensure realtime update
        }
      }
    });
  }, [scene]);
  // Scroll-based animation
  useScrollTrigger(() => {
    phoneRef.current.quaternion.copy(startQuat);
    const tempQuat = new THREE.Quaternion();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.getElementById("hero")!,
        start: "top top",
        end: "+=800",
        scrub: 0.8,
        pin: true,
        onLeave: () => (phoneRef.current.visible = false),
        onEnterBack: () => (phoneRef.current.visible = true),
      },
    });

    // Rotate from start → middle
    tl.to({ t: 0 }, {
      t: 1,
      duration: 1,
      ease: "power2.inOut",
      onUpdate() {
        tempQuat.slerpQuaternions(startQuat, middleQuat, this.progress());
        phoneRef.current.quaternion.copy(tempQuat);
      },
    });

    // Rotate from middle → end
    tl.to({ t: 0 }, {
      t: 1,
      ease: "power2.inOut",
      onUpdate() {
        tempQuat.slerpQuaternions(middleQuat, endQuat, this.progress());
        phoneRef.current.quaternion.copy(tempQuat);
      },
    });

    // Scale model for emphasis
    tl.to(phoneRef.current.scale, {
      x: 35, y: 35, z: 50,
      duration: 1,
      ease: "power2.inOut",
    }, ">");

    // Move along Z-axis
    tl.to(phoneRef.current.position, {
      z: 1,
      duration: 1,
      ease: "power2.inOut",
    }, "<");

    // Slide along X-axis for cinematic effect
    tl.to(phoneRef.current.position, {
      x: 15,
      duration: 1.5,
      ease: "power2.inOut",
    }, ">");

    return cleanupTimeline(tl);
  }, [scene]);

  // Cleanup THREE geometry/material on unmount
React.useEffect(() => {
  const phone = phoneRef.current;
  return () => {
    if (phone) {
      phone.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) mesh.material.forEach((m) => m.dispose());
          else mesh.material?.dispose();
        }
      });
    }
  };
}, []);


useEffect(() => {
  // Cleanup function: disposes all geometries and materials in the scene
  return () => {
    if (!scene) return;

    scene.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        // Dispose geometry
        mesh.geometry?.dispose();

        // Dispose material(s)
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((material) => material.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
  };
}, [scene]);

  return (
    <primitive
      ref={phoneRef}
      object={scene}
      scale={28}
      position={[0, -0.45, -1.0]}
    />
  );
}

// ------------------------
// Background Text
// ------------------------
/**
 * BackgroundText
 * ------------------------------------------------------
 * Renders animated 3D text in the background.
 * Supports scroll-based movement, theme color changes,
 * and proper cleanup of THREE resources.
 */
type BackgroundTextProps = {
  themeColor: string;
  fontSize: number;
  positionValue: [number, number, number];
};

function BackgroundText({ themeColor, fontSize, positionValue }: BackgroundTextProps) {
  const textRef = useRef<THREE.Mesh>(null!);

  useScrollTrigger((triggerEl) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        ...defaultScroll,
        onLeave: () => (textRef.current.visible = false),
        onEnterBack: () => (textRef.current.visible = true),
      },
    });

    // Slide text left
    tl.to(textRef.current.position, {
      x: -10,
      duration: 1.5,
      ease: "power2.inOut",
      delay: 0.5,
    });

    return () => {
      cleanupTimeline(tl)();
      textRef.current?.geometry?.dispose?.();
      if (Array.isArray(textRef.current.material)) {
        textRef.current.material.forEach((m) => m.dispose?.());
      } else {
        textRef.current.material?.dispose?.();
      }
    };
  }, []);

  // Update text color on theme change
  useEffect(() => {
    if (textRef.current) {
      const material = textRef.current.material as THREE.MeshStandardMaterial;
      material.color.set(themeColor);
      material.emissive.set(themeColor);
    }
  }, [themeColor]);

  return (
    <Text
      ref={textRef}
      position={positionValue}
      rotation={[0.3, 0, 0]}
      font="/fonts/Inter_28pt-Light.ttf"
      fontSize={fontSize}
      anchorX="center"
      anchorY="middle"
    >
      iPhone 17 PRO
      <meshStandardMaterial
        color={themeColor}
        emissive={themeColor}
        emissiveIntensity={8}
        transparent
        opacity={0.6}
        toneMapped={false}
      />
    </Text>
  );
}

// ------------------------
// Horizon Line
// ------------------------
/**
 * HorizonLine
 * ------------------------------------------------------
 * Creates a glowing circular plane under the phone for depth.
 * Scroll animation moves it subtly and manages resource cleanup.
 */
type HorizonLineProps = {
  themeColor: string;
};

function HorizonLine({ themeColor }: HorizonLineProps) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useScrollTrigger((triggerEl) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        ...defaultScroll,
        onLeave: () => (meshRef.current.visible = false),
        onEnterBack: () => (meshRef.current.visible = true),
      },
    });

    tl.to(meshRef.current.position, {
      x: -15,
      duration: 1.5,
      ease: "power2.inOut",
      delay: 0.5,
    });

    return () => {
      cleanupTimeline(tl)();
      meshRef.current?.geometry?.dispose?.();
      const material = meshRef.current?.material;
      if (Array.isArray(material)) material.forEach((m) => m.dispose());
      else material?.dispose?.();
    };
  }, []);

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.5, -3]}
      scale={[2.3, 0.05, 0.4]}
    >
      <circleGeometry args={[3, 100]} />
      <meshBasicMaterial color={themeColor} transparent opacity={10} side={THREE.DoubleSide} />
    </mesh>
  );
}

// ------------------------
// Apple Logo Plane
// ------------------------
/**
 * AppleLogoPlane
 * ------------------------------------------------------
 * Renders a subtle 2D Apple logo plane in the scene background.
 * Scroll-based horizontal movement and proper THREE.js cleanup.
 */
type AppleLogoPlaneProps = {
  themeColor: string;
};

function AppleLogoPlane({ themeColor }: AppleLogoPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useLoader(THREE.TextureLoader, "/Icons/appleOrg.svg");

  useScrollTrigger(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.getElementById("hero")!,
        start: "top top+=5",
        end: "+=1100",
        scrub: 0.8,
      },
    });

    // Move logo left on scroll
    tl.to(meshRef.current.position, { x: -10, duration: 1.5, ease: "power2.inOut", delay: 0.5 });

    return () => {
      cleanupTimeline(tl)();
      texture?.dispose();
      meshRef.current?.geometry?.dispose();
      if (Array.isArray(meshRef.current.material)) meshRef.current.material.forEach((m) => m.dispose?.());
      else meshRef.current.material?.dispose?.();
    };
  }, []);

  return (
    <mesh ref={meshRef} position={[0, -1.6, -2]} scale={[0.7, 0.8, 0.7]}>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial
        map={texture}
        emissive={themeColor}
        emissiveIntensity={5.5}
        transparent
        opacity={0.6}
        toneMapped={false}
      />
    </mesh>
  );
}

// ------------------------
// Scroll Lottie Animation
// ------------------------
/**
 * ScrollIndicator
 * ------------------------------------------------------
 * Displays a Lottie animation at bottom of screen to
 * indicate scroll direction. Hides when scrolled down.
 */
function ScrollIndicator() {
  const [visible, setVisible] = useState(true);
  const [animationData, setAnimationData] = useState<object | null>(null);

  useEffect(() => {
    fetch("/json/scroll-down-2.json")
      .then((res) => res.json())
      .then((data) => setAnimationData(data));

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
      className={`fixed bottom-3 left-1/2 -translate-x-1/2 z-[9999] transition-opacity duration-700 ease-in-out ${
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

/**
 * HDRIOnlyLighting Component
 * ------------------------------------------------------
 * Loads an HDR environment map and applies it only for
 * reflections and lighting — without showing the HDRI background.
 *
 * Features:
 *  - PMREM processing for physically accurate lighting
 *  - Independent control of environment brightness
 *  - Automatic cleanup of GPU memory on unmount
 *
 * Recommended:
 *  - Use with metal/roughness materials (MeshStandardMaterial)
 *  - Adjust `scene.environmentIntensity` depending on HDR brightness
 */

function HDRIOnlyLighting() {
  const { scene, gl } = useThree();

  useEffect(() => {
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envMap: THREE.Texture | null = null;

    // Load HDR using RGBELoader for full lighting data
    const loader = new RGBELoader();
    loader.setDataType(THREE.FloatType); // Preserves HDR dynamic range

    loader.load("/hdris/sunny_rose_garden_1k.hdr", (texture) => {
      // Convert HDRI to a cubemap for PBR reflection accuracy
      pmremGenerator = new THREE.PMREMGenerator(gl);
      pmremGenerator.compileEquirectangularShader();

      envMap = pmremGenerator.fromEquirectangular(texture).texture;

      // Ensure correct reflection mapping format
      envMap.mapping = THREE.EquirectangularReflectionMapping;

      // Ensure HDR texture uses correct color profile
      texture.colorSpace = THREE.SRGBColorSpace;

      // Apply HDRI as global environment lighting
      scene.environment = envMap;
      scene.environmentIntensity = 0.5; 
      // ↑ Controls HDR light and reflection strength on models

      // Hide HDRI background — only use lighting data
      scene.background = null;

      // Cleanup original HDR texture (cubemap is kept)
      texture.dispose();
    });

    // Cleanup to avoid WebGL memory leaks
    return () => {
      if (envMap) envMap.dispose();
      if (pmremGenerator) pmremGenerator.dispose();
    };
  }, [scene, gl]);

  return null;
}


// ------------------------
// Hero Canvas (Main Export)
// ------------------------
/**
 * HeroCanvas
 * ------------------------------------------------------
 * Main exported component for 3D hero section.
 * Handles:
 *  - Camera animation
 *  - Scroll-triggered 3D model animation
 *  - Background text & logo
 *  - Lottie scroll indicator
 *  - Theme updates and loader overlay
 */
type HeroCanvasBaseProps = {
  themeColor: string;
  fontSize: number;
  positionValue: [number, number, number];

};


export default function HeroCanvas({ themeColor, fontSize, positionValue, onLoaded }: HeroCanvasBaseProps & { onLoaded?: () => void }) {
 
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [isDesktop, setIsDesktop] = useState(false);
  const { progress } = useProgress(); 

  useEffect(() => {
    if (progress === 100) {
      // Wait a frame so scene renders visibly
      requestAnimationFrame(() => onLoaded?.());
    }
  }, [progress]);
  
 useEffect(() => {
    const checkScreen = () => setIsDesktop(window.innerWidth >= 640);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  if (!isDesktop) {
   // console.log("HeroCanvas skipped on mobile"); // No longer need this log on production
    return null;
  }
  else {
  return (
    <div id="desktop" ref={ref} className="w-full h-screen relative">
      <Canvas camera={{ position: [0, 0.7, 6], fov: 45 }} frameloop={inView ? "always" : "never"} >
        <Suspense fallback={null}>
          <HDRIOnlyLighting //Custom HDRI Import without background
          />
          <CameraAnimator />
          <HorizonLine themeColor={themeColor} />
          <BackgroundText themeColor={themeColor} fontSize={fontSize} positionValue={positionValue} />
          <IPhoneModel onLoaded={onLoaded} /> 
          <AppleLogoPlane themeColor={themeColor} />
          <directionalLight
            position={[0, 5,4]} // Thi is the main light source give iphone colors
            intensity={2.7}
            color={"#ffffff"}
          />
          <directionalLight
            position={[-6, 5,60]} 
            intensity={0.05}
            color={"#ffffff"}
          />
          <spotLight
            position={[-0.4, 3.5, 2]}  // This spot light spoted to phone cameras
            target-position={[0, 0, 0]}
            intensity={10}             
            distance={10}             
            angle={Math.PI / 1.5}     
            penumbra={1}             
            decay={2}
            castShadow
          />
          <EffectComposer>
            <Bloom intensity={0.8} luminanceThreshold={0.} luminanceSmoothing={1.4} radius={0.8} />
          </EffectComposer>
        </Suspense>
      </Canvas>

      <ScrollIndicator />
    </div>
  );}
}
