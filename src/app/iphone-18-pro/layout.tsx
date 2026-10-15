import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";

const font = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-ip18", display: "swap" });

const title = "iPhone 18 Pro in 3D";
const description =
  "Open the six-blade aperture, take the A20 Pro apart and recolour the page with every finish.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/iphone-18-pro" },
  twitter: { card: "summary", title, description },
};

/** Layout of the iPhone 18 Pro design. Only adds its typeface. */
export default function Iphone18Layout({ children }: { children: React.ReactNode }) {
  return <div className={font.variable}>{children}</div>;
}
