import "./globals.css";
import type { Metadata } from "next";
/**
 * Home Layout (MAIN)
 * --------------------------------------------------
 * This is the root layout for the iPhone Showcase application.
 * It wraps all pages with consistent elements like the navbar and footer,
 * applies global styles, and provides metadata for SEO and social sharing.
 */

// Component imports
import Footer from "@/components/partials/footer";

// Production URL. Next.js uses it to turn the relative image paths below into
// the absolute URLs that social networks need.
const SITE_URL = "https://iphone.ydulaj.com";

// Image shown when the site is shared. Width and height must match the real file.
const SHARE_IMAGE = {
  url: "/img/iphone17proHalfeMB.png",
  width: 574,
  height: 446,
  alt: "iPhone 17 Pro Half View",
};

export const metadata: Metadata = {
  title: {
    default: "iPhone Showcase",
    template: "%s | iPhone Showcase", // %s is replaced by the title of a sub page
  },
  description: "Explore the new iPhone design in 3D with smooth interactions.",
  keywords: ["iPhone", "3D Showcase", "Apple", "iPhone 17 Pro Max", "iPhone 2025"],
  authors: [{ name: "Dula Yasi" }],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "iPhone Showcase",
    description: "Explore the new iPhone design in 3D with smooth interactions.",
    url: SITE_URL,
    siteName: "iPhone Showcase",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "iPhone Showcase",
    description: "Explore the new iPhone design in 3D with smooth interactions.",
    images: [SHARE_IMAGE.url],
  },
  icons: {
    icon: "/Icons/apple-logo.svg",
    apple: "/Icons/apple-logo.png",
  },
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {/* Each page renders its own <main>, so the layout must not add another one */}
        {children}
        <Footer />
      </body>
    </html>
  );
}
