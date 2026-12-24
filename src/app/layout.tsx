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

export const metadata: Metadata = {
  title: {
    default: "iPhone Showcase",
    template: "Home | iPhone Showcase",
  },
  description: "Explore the new iPhone design in 3D with smooth interactions.",
  keywords: ["iPhone", "3D Showcase", "Apple", "iPhone 17 Pro Max", "iPhone 2025"],
  authors: [{ name: "Dula Yasi" }],
  metadataBase: new URL("https://testDomain.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "iPhone Showcase",
    description: "Explore the new iPhone design in 3D with smooth interactions.",
    url: "https://testDomain.com",
    siteName: "iPhone Showcase",
    images: [
      {
        url: "/img/iphone17proHalfeMB.png",
        width: 1200,
        height: 630,
        alt: "iPhone Showcase",
      },
      {
        url: "/img/iphone17proHalfeMB.png",
        width: 1200,
        height: 630,
        alt: "iPhone 17 Pro Half View",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "iPhone Showcase",
    description: "Explore the new iPhone design in 3D with smooth interactions.",
    images: ["/img/iphone17proHalfeMB.png", "/img/iphone17proHalfeMB.png"],
    creator: "@yourhandle",
  },
  icons: {
    icon: "Icons/apple-logo.svg",
    apple: "Icons/apple-logo.png",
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
