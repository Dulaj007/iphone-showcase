import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";
import Image from "next/image";

/**
 * EnvironmentSection Component
 * -----------------------------------------------------
 * Displays a set of sustainability-focused information cards
 * for the iPhone 17 Pro series. Each card highlights a specific
 * environmental initiative and opens a modal containing more
 * detailed content when selected.
 * 
 * Features:
 * - Clean card-based layout using TailwindCSS.
 * - Smooth modal open/close animations via Framer Motion.
 * - Lightweight and responsive design.
 * - Fully optimized images using Next/Image.
 * - Accessible interactive elements with clear visual cues.
 * -----------------------------------------------------
 */

/**
 * Interface representing the structure for each environmental detail card.
 * Ensures consistency and strong type-checking when mapping card data.
 */
interface CardData {
  id: number;           // Unique numeric identifier
  title: string;        // Primary heading title
  subtitle: string;     // Highlighted accent subtitle
  secondtitle: string;  // Additional inline title segment
  color: string;        // TailwindCSS class for accent color
  icon: string;         // Path to the icon displayed on card
  description: string;  // Detailed explanation shown in modal
}

/**
 * Static list of environmental information cards.
 * Each object contains all text, icons, and color data
 * necessary for both the card preview and the popup content.
 */
const cards: CardData[] = [
  {
    id: 1,
    title: "Made with",
    subtitle: " 30% recycled material ",
    secondtitle: "by weight.",
    color: "text-purple-500",
    icon: "/Icons/recycle.svg",
    description: `
Recycled Material
  
Our approach.
Using recycled materials, like 100% recycled cobalt in the battery, reduces the need to mine new material, which avoids the carbon emissions and environmental impacts of mining.

Learn more in our Product Environmental Report (PDF)

How you can help.
You can protect the earth’s precious resources by trading in, passing down, or recycling devices and accessories you no longer use. You can bring them into any Apple Store for free, secure recycling. We also offer other ways to recycle, including mail-in options.

Learn how to trade in or recycle devices
    `,
  },
  {
    id: 2,
    title: "Manufactured with",
    subtitle: " 40% renewable electricity.",
    secondtitle: "",
    color: "text-orange-500",
    icon: "/Icons/electric.svg",
    description: `
Renewable Electricity

Our approach.
Using electricity from renewable sources like wind and solar across our global supply chain — instead of fossil fuels — significantly reduces carbon emissions from manufacturing Apple products.

Learn more in our Product Environmental Report (PDF)

How you can help.
You can extend the lifespan of your batteries and Apple products by using Optimized Battery Charging. It works by learning your charging habits and delaying the final charge — from 80% to 100% — until you are likely to need it.

Learn more about Optimized Battery Charging
    `,
  },
  {
    id: 3,
    title: "Ships in compact packaging for",
    subtitle: " 25% more units ",
    secondtitle: "per trip.",
    color: "text-cyan-600",
    icon: "/Icons/box.svg",
    description: `
Package and Ship

Our approach.
To ship multiple iPhone 17 Pro and iPhone 17 Pro Max at once, we designed smaller boxes that use less cardboard, reducing paper waste and carbon emissions because more units can be shipped per trip.

Learn more in our Product Environmental Report (PDF)

How you can help.
New Apple products come in paper packaging that’s 100% fiber-based. In most places, you can put the entire box into your household recycling bin. You can also bring Apple packaging to any Apple Store and we’ll recycle it for free.

Learn more about recycling
    `,
  },
];

/**
 * Main EnvironmentSection component.
 * Renders the cards and handles modal open/close logic.
 */
export default function EnvironmentSection() {
  // Holds the card currently selected by the user.
  // If null, no modal is displayed.
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // While the modal is open: move focus into it, close it with Escape, and
  // give the focus back to the card that opened it afterwards.
  useEffect(() => {
    if (!selectedCard) return;

    const openedFrom = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus({ preventScroll: true });

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCard(null);
    };
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      openedFrom?.focus({ preventScroll: true });
    };
  }, [selectedCard]);

  // The cards are divs, so Enter and Space have to be handled by hand
  const handleCardKeyDown = (event: KeyboardEvent, card: CardData) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault(); // Space would scroll the page
    setSelectedCard(card);
  };

  return (
    <section className="relative text-[var(--text-inverse)] bg-[var(--color-foreground)] py-16 text-center px-6">
      {/* ----- Section Header ----- */}
      <h2 className="text-4xl md:text-5xl font-semibold mb-2">
        iPhone 17 Pro and the environment.
      </h2>

      <p className="text-[var(--color-link)] mt-3 text-sm mb-10">
        Learn more in our Product Environmental Report (PDF)
      </p>

      {/* ----- Card Grid Layout ----- */}
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {cards.map((card) => (
          <div
            key={card.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedCard(card)} // Open modal with selected card
            onKeyDown={(event) => handleCardKeyDown(event, card)}
            className="relative bg-[var(--color-white)] shadow-sm rounded-2xl p-8 text-left 
            cursor-pointer transition-all hover:scale-[1.03] duration-500 hover:shadow-md"
          >
            {/* Card Icon */}
           <div className="relative w-12 h-12 mb-2">
          <Image
            src={card.icon}
            alt={`${card.title} icon`}
            fill
            className="object-contain" // keeps SVG aspect ratio
          />
        </div>

            {/* Card Title & Subtitle */}
            <p className="text-xl pr-3 text-[var(--color-black)] font-extrabold mb-2 leading-snug">
              {card.title}{" "}
              <span className={`text-lg ${card.color}`}>
                {card.subtitle}
              </span>
              {card.secondtitle}
            </p>

            {/* Floating Plus Button Indicator */}
            <div className="absolute bottom-5 right-5 bg-[var(--color-black)] text-[var(--color-white)] rounded-full w-8 h-8 flex items-center justify-center">
              <Plus size={18} />
            </div>
          </div>
        ))}
      </div>

      {/* ----- Popup Modal (Framer Motion Animated) ----- */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="fixed inset-0 bg-[var(--color-black)]/5 backdrop-blur-xl bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}        // Fade in overlay
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}           // Fade out overlay
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="environment-modal-title"
              className="bg-[var(--color-white)] rounded-3xl max-w-2xl w-full mx-4 p-8 relative text-left overflow-y-auto max-h-[80vh]"
              initial={{ scale: 0.9, opacity: 0 }}   // Zoom-in animation
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}       // Zoom-out animation
              transition={{ duration: 0.3 }}
            >
              {/* Close Button (top-right corner) */}
              <button
                ref={closeButtonRef}
                aria-label="Close"
                className="absolute top-4 right-4 bg-[var(--color-black)]/95 text-[var(--color-white)] rounded-full p-2"
                onClick={() => setSelectedCard(null)} // Close modal
              >
                <X size={20} />
              </button>

              {/* Modal Content */}
              <div className="prose max-w-none text-[var(--color-black)]/95 whitespace-pre-line">
                {/* Extracts the heading from the first non-empty line of the description */}
                <h2 id="environment-modal-title" className="text-2xl font-bold mb-4">
                  {selectedCard.description.split("\n")[1]}
                </h2>

                {/* Full description text */}
                <p>{selectedCard.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
