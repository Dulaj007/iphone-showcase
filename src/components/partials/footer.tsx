import Link from "next/link";

/**
 * ============================================================
 * Footer Component
 * ============================================================
 * Purpose:
 * Implements a fully responsive, multi-column footer modeled after
 * the Apple website's structure and visual hierarchy. This footer
 * showcases grouped navigational sections, legal information, SEO
 * structured data, and global site links.
 *
 * Key Design Principles:
 * - Modular data-driven layout: Each section is defined in a structured
 *   array, allowing scalable modification without layout changes.
 * - Semantic HTML: Improves accessibility and clarity for assistive tools.
 * - TailwindCSS utility classes: Enables adaptive spacing, grid layout,
 *   color theming, and text styling across breakpoints.
 * - JSON-LD Schema: Injected into the DOM for search engine optimization
 *   and improved brand entity indexing on platforms like Google Search.
 *
 * Accessibility Notes:
 * - Clear headings (<h3>) provide screen-reader friendly structure.
 * - Hover states improve user feedback and discoverability of links.
 * - Color variables allow dark/light theme compatibility.
 */

export default function Footer() {
  /**
   * Sections Data Structure
   * ------------------------------------------------------------
   * Defines all footer content in a single array. Each section
   * contains a title and a list of navigational links.
   *
   * Benefits:
   * - Easily maintainable and extendable
   * - Clean separation between UI rendering and data
   * - Enables future dynamic rendering or CMS integration
   */
  const sections = [
    {
      title: "Shop and Learn",
      links: [
        "Store", "Mac", "iPad", "iPhone", "Watch", "Vision", "AirPods",
        "TV & Home", "AirTag", "Accessories", "Gift Cards",
      ],
    },
    {
      title: "Apple Wallet",
      links: ["Wallet", "Apple Card", "Apple Pay", "Apple Cash"],
    },
    {
      title: "Account",
      links: [
        "Manage Your Apple Account", "Apple Store Account", "iCloud.com",
      ],
    },
    {
      title: "Entertainment",
      links: [
        "Apple One", "Apple TV+", "Apple Music", "Apple Arcade",
        "Apple Fitness+", "Apple News+", "Apple Podcasts",
        "Apple Books", "App Store",
      ],
    },
    {
      title: "Apple Store",
      links: [
        "Find a Store", "Genius Bar", "Today at Apple", "Group Reservations",
        "Apple Camp", "Apple Store App", "Certified Refurbished",
        "Apple Trade In", "Financing", "Carrier Deals at Apple",
        "Order Status", "Shopping Help",
      ],
    },
    {
      title: "For Business",
      links: ["Apple and Business", "Shop for Business"],
    },
    {
      title: "For Education",
      links: [
        "Apple and Education", "Shop for K-12", "Shop for College",
      ],
    },
    {
      title: "For Healthcare",
      links: ["Apple and Healthcare"],
    },
    {
      title: "For Government",
      links: [
        "Apple and Government", "Shop for Veterans and Military",
        "Shop for State and Local Employees", "Shop for Federal Employees",
      ],
    },
    {
      title: "Apple Values",
      links: [
        "Accessibility", "Education", "Environment", "Inclusion and Diversity",
        "Privacy", "Racial Equity and Justice", "Supply Chain Innovation",
      ],
    },
    {
      title: "About Apple",
      links: [
        "Newsroom", "Apple Leadership", "Career Opportunities", "Investors",
        "Ethics & Compliance", "Events", "Contact Apple",
      ],
    },
  ];

  return (
    <footer className="bg-[var(--color-white)]/95 relative border-t border-[var(--color-black)]/20 backdrop-blur-md text-[var(--color-black)]/80 text-sm">
      
      {/* 
        ===================================================================
        JSON-LD Structured Data
        ===================================================================
        Injects organization metadata into the DOM using schema.org format.
        This improves brand identity recognition on search engines and
        enables rich search results.

        `dangerouslySetInnerHTML` is required for inline JSON-LD since React
        restricts HTML injection by default for security reasons.
      */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Apple Inc.",
            url: "https://www.apple.com",
            sameAs: [
              "https://www.facebook.com/apple",
              "https://twitter.com/apple",
              "https://www.instagram.com/apple/",
            ],
          }),
        }}
      />

      {/* 
        =======================================================================
        Footer Layout Wrapper
        =======================================================================
        Defines main content container with responsive padding and max width.
        Maintains consistent alignment across device sizes.
      */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* 
          ==============================================================
          Grid Layout for Section Columns
          ==============================================================
          Responsive grid:
          - 2 columns on mobile
          - Expands up to 6 columns on large screens
          Ensures optimal readability and structure across breakpoints.
        */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6 gap-8">
          {sections.map((section) => (
            <div key={section.title}>
              
              {/* Category Title */}
              <h3 className="font-semibold mb-2 text-[var(--color-black)]">
                {section.title}
              </h3>

              {/* Links List */}
              <ul className="space-y-1">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="hover:underline hover:text-[var(--color-black)] transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>

            </div>
          ))}
        </div>

        {/* 
          =======================================================================
          Bottom Footer Bar
          =======================================================================
          Contains:
          - Copyright
          - Global policy links
          - Regional location indicator

          Flex layout adapts from vertical (mobile) to horizontal (desktop).
        */}
        <div className="mt-10 pt-6 border-t border-[var(--color-black)]/20 text-xs flex flex-col md:flex-row justify-between items-center gap-3">

          {/* Dynamic Year */}
          <p className="text-[var(--color-black)]/80">
            © {new Date().getFullYear()} Apple Inc. All rights reserved.
          </p>

          {/* 
            Policy Navigation Links
            Displayed using separators (•) for clean visual grouping.
          */}
          <div className="flex flex-wrap justify-center gap-3 text-[var(--color-black)]/80 hover:text-[var(--color-black)]">
            <Link href="#" className="hover:underline ">Privacy Policy</Link>
            <span>•</span>
            <Link href="#" className="hover:underline ">Terms of Use</Link>
            <span>•</span>
            <Link href="#" className="hover:underline ">Sales and Refunds</Link>
            <span>•</span>
            <Link href="#" className="hover:underline ">Legal</Link>
            <span>•</span>
            <Link href="#" className="hover:underline ">Site Map</Link>
          </div>

          {/* Regional Indicator */}
          <p className="text-[var(--color-black)]/80">Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
