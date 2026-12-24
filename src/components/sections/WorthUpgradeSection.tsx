"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Feature type definition
 * --------------------------------------------------
 * Represents each upgrade feature for comparison cards.
 * 
 * - `type`: Determines which layout/text renderer to use.
 * - `param`: Numeric or string value used for some feature types (battery, gpu).
 * - `image`: Path to the image asset displayed for the feature.
 */
interface Feature {
  type:
    | "design"
    | "battery"
    | "camera"
    | "gpu"
    | "centerstage"
    | "prodisplay"
    | "record"
    | "ceramic";
  param?: string | number;
  image: string;
}

/**
 * Comparison structure
 * --------------------------------------------------
 * Each comparison object includes:
 * - `label`: Model name to show in dropdown.
 * - `features`: Array of upgrade features relevant to that iPhone model.
 */
interface Comparison {
  label: string;
  features: Feature[];
}

/**
 * Comparison Dataset
 * --------------------------------------------------
 * A mapping of iPhone model keys to their comparison data.
 * Each entry includes a list of features that will be shown
 * when comparing that model to the iPhone 17 Pro.
 */
const comparisons: Record<string, Comparison> = {
  "iphone-13": {
    label: "iPhone 13",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 20, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2.5x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
      { type: "prodisplay", image: "/img/upgrade/Pro_display_120hz.png" },
    ],
  },
  "iphone-13-pro": {
    label: "iPhone 13 Pro",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 17, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2.2x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
      { type: "record", image: "/img/upgrade/iPhone-16-Pro-display.png" },
    ],
  },
  "iphone-14": {
    label: "iPhone 14",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 19, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2.2x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
      { type: "prodisplay", image: "/img/upgrade/Pro_display_120hz.png" },
    ],
  },
  "iphone-14-pro": {
    label: "iPhone 14 Pro",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 16, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
      { type: "record", image: "/img/upgrade/iPhone-16-Pro-display.png" },
    ],
  },
  "iphone-14-pro-max": {
    label: "iPhone 14 Pro Max",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 10, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
      { type: "record", image: "/img/upgrade/iPhone-16-Pro-display.png" },
    ],
  },
  "iphone-15": {
    label: "iPhone 15",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 19, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "2x", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "ceramic", image: "/img/upgrade/Ceramic_Shield-2.jpg" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
    ],
  },
  "iphone-16-pro": {
    label: "iPhone 16 Pro",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 16, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "50%", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "ceramic", image: "/img/upgrade/Ceramic_Shield-2.jpg" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
    ],
  },
  "iphone-15-pro-max": {
    label: "iPhone 15 Pro Max",
    features: [
      { type: "design", image: "/img/upgrade/Forged_aluminum.png" },
      { type: "battery", param: 10, image: "/img/upgrade/more_battery.png" },
      { type: "camera", image: "/img/upgrade/48mp-camera.png" },
      { type: "gpu", param: "50%", image: "/img/upgrade/iPhone-16-Pro-display.png" },
      { type: "ceramic", image: "/img/upgrade/Ceramic_Shield-2.jpg" },
      { type: "centerstage", image: "/img/upgrade/18MP_Center_Stage_camera.png" },
    ],
  },
};

/**
 * Feature Renderer
 * --------------------------------------------------
 * This helper function handles the rendering logic for each
 * feature type. This avoids repetitive JSX in the main component.
 *
 * Each case block returns a small feature card layout tailored
 * to the feature's design, parameters, and image assets.
 */
function renderFeatureText(feature: Feature) {
  const subtext = "desc-text tracking-wider  text-center";
  const bold = "sub-title-text text-center";

  switch (feature.type) {
    case "design":
      return (
        <div className="flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 h-full">
          <p className={subtext}>Forged aluminum <br></br>unibody design</p>
          <div className=" w-60 h-10 md:h-20 mt-2 relative">
            <Image src={feature.image} alt="design" fill className="object-contain" />
          </div>
        </div>
      );

    case "battery":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 p-5 items-center justify-center h-full">
          <p className={subtext}>Up to</p>
          <p className={bold}>{feature.param} more</p>
          <div className="flex items-center justify-center gap-1">
            <p className={bold}>hours</p>
            <Image
              src={feature.image}
              alt="battery"
              width={50}
              height={50}
              className="object-contain"
            />
          </div>
          <p className={`${subtext} pb-1`}>
            video playback on <br></br>iPhone 17 Pro Max11
          </p>
        </div>
      );

    case "camera":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 p-5 sm:pt-10  items-center">
          <p className={subtext}>48MP rear cameras<br className="hidden md:block"></br> and Camera Control</p>
          <div className="mt-3 w-20 md:w-40 h-30 md:h-35 relative">
            <Image src={feature.image} alt="camera" fill className="object-contain opacity-90" />
          </div>
        </div>
      );

    case "gpu":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 items-center justify-center h-full">
          <p className={subtext}>Up to</p>
          <p className={bold}>{feature.param} faster</p>
          <p className={`${subtext} mt-1`}>GPU performance</p>
        </div>
      );

    case "ceramic":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 p-5 sm:pt-10 items-center">
          <p className={subtext}>
            Ceramic Shield 2 3x <br></br>more scratch resistant
          </p>
          <div className="mt-3 w-20 md:w-40 h-30 relative">
            <Image src={feature.image} alt="ceramic" fill className="object-contain" />
          </div>
        </div>
      );

    case "centerstage":
      return (
        <div className="flex flex-col  hover:scale-105 transition-transform duration-300 p-5 sm:pt-10 items-center">
          <p className={subtext}>18MP Center Stage <br></br> front camera</p>
          <div className="mt-3 w-30 md:w-40 h-45 relative">
            <Image src={feature.image} alt="front-camera" fill className="object-contain" />
          </div>
        </div>
      );

    case "prodisplay":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 p-5 sm:pt-10 items-center">
          <p className={subtext}>Pro display with  <br></br>  ProMotion up to 120Hz</p>
          <div className="mt-3 w-30 md:w-40 h-46 relative">
            <Image src={feature.image} alt="prodisplay" fill className="object-contain" />
          </div>
        </div>
      );

    case "record":
      return (
        <div className="flex flex-col hover:scale-105 transition-transform duration-300 items-center justify-center h-full">
          <p className={subtext}>Record video in 4K <br></br> 120 fps Dolby Vision</p>
        </div>
      );
  }
}

/**
 * UpgradeSection Component
 * --------------------------------------------------
 * Main comparison UI component.
 *
 * Responsibilities:
 * - Manages selected iPhone model state.
 * - Displays header, dropdown selector, feature grid, and footer section.
 * - Uses Framer Motion (AnimatePresence + motion.div)
 *   to smoothly fade feature cards during model changes.
 */
export default function WorthUpgradeSection() {
  // Selected iPhone model key from dropdown
  const [selectedModel, setSelectedModel] = useState("iphone-13");

  // Selected model's associated comparison data
  const data = comparisons[selectedModel];

  return (
    <section className="relative  bg-[var(--color-background)]  py-20">
      <div className="max-w-6xl bg-[var(--color-surface)] rounded-4xl mx-auto px-4 shadow-[0_20px_40px_-10px_var(--color-black)]">

        {/* --------------------------------------------------
            Header + Model Selector
           -------------------------------------------------- */}
        <div className="mx-2 pt-15 sm:mx-6 lg:mx-20 flex flex-col md:flex-row justify-between items-start mb-5 gap-6">
          
          {/* Section Title */}
          <div className="flex flex-col">
            <h1 className="title-text-secondary tracking-wider font-bold mb-2">
              Worth the upgrade?{" "}
              <span className="block text-[var(--text-accent)]">100 percent.</span>
            </h1>
            <p className="closerLook-dec">
              A few ways <span className="text-[var(--color-primary)] tracking-wider">iPhone 17 Pro</span> gives you more.
            </p>
          </div>

          {/* Model Selection Dropdown */}
          <div className="flex flex-col justify-center">
            <label
              htmlFor="model-select"
              className="tracking-wider text-[var(--color-accent)]/80 font-semibold text-sm mb-2 md:mb-0"
            >
              Select an iPhone to<br></br>
              compare to iPhone 17 Pro:
            </label>

            <select
              id="model-select"
              className="text-lg mt-3 bg-[var(--color-surface-alt)] text-[var(--color-accent)]  border border-[var(--color-accent)]/60 rounded-4xl px-4 py-2 focus:outline-none focus:ring-2 focus:[var(--color-white)]/60"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
            >
              {Object.entries(comparisons).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* --------------------------------------------------
            Feature Cards Grid
           --------------------------------------------------
           AnimatePresence ensures:
           - When selectedModel changes,
             the entire grid fades out then fades in.
        */}
        <div className="mx-2 sm:mx-6 lg:mx-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedModel} // Ensures animation runs on model change
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-8 w-full"
            >
              {data.features.map((feature) => (
                <div
                  key={feature.type} // type is unique per card
                  className="border border-[var(--color-dark-transparent-border)] bg-[var(--color-light-transparent)]  rounded-2xl flex flex-col items-center justify-between  shadow-[var(--color-black)]/30 hover:shadow-[var(--color-white)]/60 transition-all duration-300"
                >
                  {renderFeatureText(feature)}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* --------------------------------------------------
            Footer CTA
           -------------------------------------------------- */}
        <div className="py-15  text-center">
          <h2 className="sub-title-text mb-2">Apple Trade In</h2>
          <p className="desc-text-static mb-4">
            Get credit toward a new iPhone when you trade in an eligible device.
          </p>
          <a
            href="#"
            className="text-[var(--color-link)] hover:text-[var(--color-link-hover)] hover:underline transition-colors"
          >
            Find your trade-in value &gt;
          </a>
        </div>

      </div>
    </section>
  );
}
