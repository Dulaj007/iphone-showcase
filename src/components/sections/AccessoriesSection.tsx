import Image from "next/image";

/**
 * AccessoriesSection Component
 * --------------------------------------------------
 * A fully responsive UI block that displays a curated selection
 * of iPhone accessories. Each accessory is shown with:
 * 
 *  - A high-quality image (Next.js Image optimization enabled)
 *  - Title highlighted in the theme’s accent color
 *  - Body description explaining materials or functionality
 *
 * The layout uses a dynamic grid that adapts from 1-column on mobile
 * to 2-columns on small screens and 3-columns on medium+ screens.
 *
 * Hover interactions:
 *  - Accessory images subtly scale up (CSS transform) to enhance
 *    the premium visual appeal while keeping performance optimal.
 *
 * The component is fully theme-aware, relying on CSS variables for
 * consistent colors across light/dark modes and dynamic themes.
 */

// ------------------------------------
// Type Definition
// ------------------------------------

/**
 * Accessory
 * --------------------------------------------------
 * Represents a single accessory item in the list.
 *
 * Properties:
 *  - img   : Local path to the asset used by Next.js <Image>
 *  - title : Name of the accessory (displayed bold)
 *  - desc  : Supporting description text
 */
interface Accessory {
  img: string;    // Path to accessory image inside `/public`
  title: string;  // Accessory name to display
  desc: string;   // Long-form description text
}

// ------------------------------------
// Data: Accessories List
// ------------------------------------

/**
 * accessoriesData
 * --------------------------------------------------
 * Static array providing accessory information to the component.
 *
 * Each entry is displayed as a grid card consisting of:
 *  - A responsive image container (aspect-ratio preserved)
 *  - A text block combining bold title + description
 *
 * Additional images or accessories can be added here without
 * modifying the component itself, enabling easy scaling.
 */
const accessoriesData: Accessory[] = [
  {
    img: "/img/Accessories/a01.jpg",
    title: "TechWoven Case",
    desc: "Made from a custom technical woven fabric of multiple colored yarns. The sides of the case are coated and textured for a better grip. Available in five colors.",
  },
  {
    img: "/img/Accessories/a02.jpg",
    title: "Crossbody Strap",
    desc: "Allows you to comfortably wear your iPhone hands-free. Embedded flexible magnets with stainless steel sliding mechanisms make it effortless to adjust for a perfect fit.",
  },
  {
    img: "/img/Accessories/a03.jpg",
    title: "Silicone Case",
    desc: "Six striking colors, now with two connection points that allow secure attachment to the new Crossbody Strap.",
  },
];

// ------------------------------------
// Component Definition
// ------------------------------------

/**
 * AccessoriesSection
 * --------------------------------------------------
 * The main exported component that renders:
 *
 *  1. Header block (title, subtitle, CTA link)
 *  2. Responsive grid containing each accessory card
 *
 * Layout Strategy:
 *  - The section wrapper uses padding + theme background.
 *  - The grid auto-adjusts via Tailwind's utility classes:
 *      - 1 column on mobile
 *      - 2 columns on small screens
 *      - 3 columns on medium and larger screens
 *
 * Image Rendering:
 *  - <Image fill> used to maintain aspect ratio and performance
 *  - object-cover ensures full coverage inside the rounded container
 *  - First image marked as priority for perceived speed benefits
 *
 * UX:
 *  - Subtle hover zoom (scale) reinforces premium aesthetic
 *  - Text description wraps nicely due to max-width constraints
 */
export default function AccessoriesSection() {
  return (
    <section className="bg-[var(--color-background)] py-16 px-4 relative">
      {/* ------------------------------------
          Section Header (Title + CTA Link)
          ------------------------------------ */}
      <div className="text-center space-y-2 mb-10">
        {/* Compact subtitle above the heading */}
        <p className=" small-title-text">Accessories</p>

        {/* Main heading */}
        <h2 className="title-text">Pro pairings.</h2>

        {/* CTA link styled using theme colors */}
        <a
          href="#"
          className="text-[var(--color-link)] hover:text-[var(--color-link-hover)] text-base font-medium hover:underline"
        >
          Shop all iPhone accessories &#8594;
        </a>
      </div>

      {/* ------------------------------------
          Responsive Accessories Grid
          ------------------------------------
          - max-w-6xl centers the grid with consistent horizontal bounds
          - Uses grid-cols-1 → 2 → 3 responsive progression
          - gap-5 ensures spacing consistency across all viewports
        */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {accessoriesData.map((item, idx) => (
          <div
            key={item.title}
            className="flex flex-col items-center text-center sm:text-left"
          >
            {/* ------------------------------------
                Image Wrapper
                ------------------------------------
                - Maintains a fixed aspect ratio using Tailwind's aspect utilities:
                    • 3/3 on small screens (square)
                    • 3/4 on medium+ screens (portrait)
                - overflow-hidden + rounded corners create a clean card aesthetic
                - Uses a large shadow for depth against the background
              */}
         <div className="shadow-[0_20px_40px_-10px_var(--color-black)] relative w-[70%] sm:w-[80%] md:w-[100%] aspect-[3/3] md:aspect-[3/4] rounded-2xl overflow-hidden mb-6">
       <Image
        src={item.img}
        alt={item.title}
        fill
        className="object-cover w-full hover:scale-105 transition-transform duration-300"
        priority={idx === 0}
        sizes="(max-width: 640px) 70vw, (max-width: 768px) 80vw, 100vw"
      />
        </div>


            {/* ------------------------------------
                Text Block (Title + Description)
                ------------------------------------
                - max-w-xs keeps characters readable in wider cards
                - Title highlighted using theme accent color and font weight
              */}
            <p className="desc-text-static max-w-xs">
              <span className="text-[var(--color-accent)] font-bold">
                {item.title}{" "}
              </span>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
