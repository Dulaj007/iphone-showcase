import Head from "next/head";

/**
 * DynamicHeader Component
 * --------------------------------------------------
 * A reusable SEO meta header for Next.js (App Router).
 * Allows pages or layouts to dynamically inject metadata,
 * Open Graph, and Twitter Card details.
 */

interface DynamicHeaderProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  author?: string;
  themeColor?: string;
  siteName?: string;
}

export default function DynamicHeader({
  title,
  description,
  keywords = [],
  image = "/meta/default-og.jpg",
  url = "",
  author = "EcoHeroes LK Team",
  themeColor = "#ffffff",
  siteName = "EcoHeroes LK",
}: DynamicHeaderProps) {
  const keywordString = keywords.join(", ");

  return (
    <Head>
      {/* Standard SEO Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywordString && <meta name="keywords" content={keywordString} />}
      <meta name="author" content={author} />
      <meta name="theme-color" content={themeColor} />

      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      {url && <meta property="og:url" content={url} />}

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Favicon / App Icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
    </Head>
  );
}
