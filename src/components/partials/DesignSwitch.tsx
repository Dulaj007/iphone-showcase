"use client";

import { usePathname } from "next/navigation";

const designs = [
  { href: "/", label: "17 Pro", name: "Old design, iPhone 17 Pro" },
  { href: "/iphone-18-pro", label: "18 Pro", name: "New design, iPhone 18 Pro" },
];

/**
 * DesignSwitch Component
 * --------------------------------------------------
 * Small switch at the bottom right of every page. It moves between the
 * iPhone 17 Pro design and the iPhone 18 Pro design.
 *
 * It uses normal links instead of next/link on purpose: both designs share the
 * cached 3D model and change it while scrolling. A full page load gives each
 * design a fresh copy and frees the graphics memory of the other one.
 */
export default function DesignSwitch() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Design"
      className="fixed bottom-4 right-4 z-[600] flex rounded-full bg-black/80 p-1 text-sm font-semibold text-white shadow-lg ring-1 ring-white/25"
    >
      {designs.map(({ href, label, name }) => {
        const isCurrent = pathname === href;
        return (
          <a
            key={href}
            href={href}
            aria-label={name}
            aria-current={isCurrent ? "page" : undefined}
            className={`flex min-h-10 items-center rounded-full px-4 transition-colors ${
              isCurrent ? "bg-white text-black" : "hover:bg-white/20"
            }`}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
