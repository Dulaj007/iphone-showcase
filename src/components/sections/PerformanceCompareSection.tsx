import React, { useState } from "react";

/** 
 * Interfaces to define the structure of the data.
 * --------------------------------------------------
 * ComparisonItem:
 *  - Represents a single performance metric (CPU, GPU, video hours, etc.)
 *  - label: short prefix text (e.g., "Up to")
 *  - value: metric value (e.g., "50% faster")
 *  - desc: description or context for the value
 * 
 * ModelData:
 *  - A mapping of iPhone model names to an array of ComparisonItems
 */
interface ComparisonItem {
  label: string;
  value: string;
  desc: string;
}

interface ModelData {
  [key: string]: ComparisonItem[];
}

/** 
 * PerformanceCompareSection Component
 * --------------------------------------------------
 * Purpose:
 *  - Displays a performance comparison section for different iPhone models.
 *  - Users can select a model from a dropdown and view relevant performance metrics.
 *  - Includes a responsive grid layout with CPU, GPU, and battery/video performance stats.
 *  - Styling uses CSS variables to ensure theme consistency (dark/light mode).
 */
export default function PerformanceCompareSection() {
  /** --------------------------- Data Source --------------------------- */
  const data: ModelData = {
    "iPhone 13": [
      { label: "Up to", value: "40% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "10 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "16 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 13 Pro": [
      { label: "Up to", value: "50% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2.2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "11 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "17 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 13 Pro Max": [
      { label: "Up to", value: "50% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2.2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "5 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "11 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 14": [
      { label: "Up to", value: "50% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2.2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "13 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "19 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 14 Pro Max": [
      { label: "Up to", value: "40% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "4 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "10 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 15": [
      { label: "Up to", value: "40% faster", desc: "6-core CPU" },
      { label: "Up to", value: "2x faster", desc: "6-core GPU" },
      { label: "Up to", value: "13 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "19 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 15 Pro": [
      { label: "Up to", value: "20% faster", desc: "6-core CPU" },
      { label: "Up to", value: "50% faster", desc: "6-core GPU" },
      { label: "Up to", value: "10 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "16 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
    "iPhone 15 Pro Max": [
      { label: "Up to", value: "20% faster", desc: "6-core CPU" },
      { label: "Up to", value: "50% faster", desc: "6-core GPU" },
      { label: "Up to", value: "4 more hours", desc: "video playback on iPhone 17 Pro¹" },
      { label: "Up to", value: "10 more hours", desc: "video playback on iPhone 17 Pro Max¹" },
    ],
  };

  /** --------------------------- State --------------------------- */
  // Track the currently selected iPhone model
  const [selectedModel, setSelectedModel] = useState<keyof typeof data>("iPhone 13");

  // Retrieve the comparison metrics for the currently selected model
  const comparisons = data[selectedModel];

  /** --------------------------- Render Component --------------------------- */
  return (
    <section className="flex relative justify-center items-center bg-[var(--color-background)] text-[var(--color-text)] py-16 px-4">
      
      {/* ---------- Container for Dropdown and Comparison Grid ---------- */}
      <div className="w-full my-20 max-w-6xl bg-gradient-to-b from-[var(--color-surface-alt)] to-transparent rounded-3xl p-15 text-center md:text-left transition-all duration-300">
        
        {/* ---------- Dropdown Selection ---------- */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-start gap-4 mb-10">
          {/* Label for dropdown */}
          <span className="closerLook-title">Compare with</span>

          {/* Model Selection Dropdown */}
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value as keyof typeof data)}
            className="border bg-[var(--color-surface-alt)] rounded-full px-5 py-2 text-sm focus:outline-none closerLook-title"
          >
            {/* Dynamically populate options based on keys in data */}
            {Object.keys(data).map((model) => (
              <option key={model}>{model}</option>
            ))}
          </select>
        </div>

        {/* ---------- Comparison Grid ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-left md:text-left">
          {comparisons.map((item, index) => (
            <div key={index}>
              {/* Metric Label */}
              <p className="desc-text mb-1">{item.label}</p>

              {/* Metric Value */}
              <h3 className="sub-title-text">{item.value}</h3>

              {/* Metric Description */}
              <p className="desc-text-static pr-0 lg:pr-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
