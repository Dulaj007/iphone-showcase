import type { Metadata } from "next";
import { Geist } from "next/font/google";
import type { CSSProperties } from "react";

const font = Geist({ subsets: ["latin"], variable: "--font-ip18", display: "swap" });

const title = "iPhone 18 Pro in 3D";
const description =
  "Watch the camera come apart, open its aperture, zoom across a valley and turn the phone while it charges.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/iphone-18-pro" },
  twitter: { card: "summary", title, description },
};

// Height of the design switch at the bottom right, so that nothing of the page ends up under it
const corner = { "--ip18-corner": "52px" } as CSSProperties;

/** Layout of the iPhone 18 Pro design. Adds its typeface and the space for the switch. */
export default function Iphone18Layout({ children }: { children: React.ReactNode }) {
  return <div className={font.variable} style={corner}>{children}</div>;
}
