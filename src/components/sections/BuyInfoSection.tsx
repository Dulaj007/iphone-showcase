import Image from "next/image";

/**
 * ========================================================================
 * BuyInfoSection Component
 * ========================================================================
 * Purpose:
 * --------
 * This component renders a fully responsive promotional comparison block
 * highlighting two iPhone models — iPhone 17 Pro and iPhone Air.
 *
 * Key Features:
 * -------------
 * • Modern Apple-style layout using Tailwind CSS  
 * • Device images optimized with next/image  
 * • Side-by-side comparison of design, specs, pricing, and features  
 * • CTA actions for purchase and more information  
 * • Visual separation using dividers and structured spacing  
 * • Includes both UI and accessibility-related considerations  
 *
 * Developer Notes:
 * ----------------
 * • All visuals use vector-like PNG/SVG for crisp quality.  
 * • Uses grid layout for clean symmetric alignment across breakpoints.  
 * • Tailwind variables allow seamless support for theming (light/dark).  
 * • Content spacing and typography follow Apple design proportions.  
 *
 * ========================================================================
 */
export default function BuyInfoSection() {
  return (
    <section className="bg-[var(--color-background)] relative">
      <div className="bg-[var(--color-foreground)] py-20 rounded-t-[40px] sm:rounded-t-[100px]">
        <div className="max-w-7xl mx-auto text-left">
          <h2 className="text-4xl md:text-5xl text-[var(--text-inverse)] font-semibold mb-10 ml-5">
            Keep exploring iPhone.
          </h2>

          <div className="max-w-7xl shadow-[0_20px_40px_-10px_var(--color-black)]/20 bg-[var(--color-white)] rounded-4xl p-3 sm:p-8 mx-auto text-center">
            <div className="grid grid-cols-2 text-sm md:text-lg font-bold gap-0 justify-center">
              <div className="flex flex-col items-center space-y-4">
                <div className="relative w-full max-w-[350px] aspect-[1/1] mx-auto">
                  <Image
                    src="/img/BuyImages/buy17p.png"
                    alt="iPhone 17 Pro"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                </div>
                <p className="text-[var(--color-primary)] font-bold">New</p>
                <h3 className="text-2xl font-semibold text-[var(--color-black)]">
                  iPhone 17 Pro
                </h3>
                <p className="text-[var(--color-black)]/70 max-w-sm font-normal">
                  Innovative design for ultimate performance and battery life.
                </p>
                <p className="font-bold text-[var(--color-black)]">
                  From $1099 or $45.79/mo. for 24 mo.*
                </p>
                <a
                  href="#"
                  className="text-[var(--color-link)] hover:underline font-medium text-sm"
                >
                  Buy &gt;
                </a>
              </div>

              <div className="flex flex-col text-sm md:text-lg font-bold items-center space-y-4">
                <div className="relative w-full max-w-[350px] aspect-[1/1] mx-auto">
                  <Image
                    src="/img/BuyImages/iphoneair.jpg"
                    alt="iPhone Air"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 350px"
                  />
                </div>
                <p className="text-[var(--color-orange)] font-bold">New</p>
                <h3 className="text-2xl font-semibold text-[var(--color-black)]">
                  iPhone Air
                </h3>
                <p className="text-[var(--color-black)]/70 max-w-sm font-normal">
                  The thinnest iPhone ever. With the power of pro inside.
                </p>
                <p className="font-bold text-[var(--color-black)]">
                  From $999 or $41.62/mo. for 24 mo.*
                </p>
                <a
                  href="#"
                  className="text-[var(--color-link)] hover:underline font-medium text-sm"
                >
                  Learn more
                </a>
              </div>
            </div>

            <div className="border-t border-gray-300 my-12"></div>

            <div className="grid grid-cols-2 text-xs sm:text-sm font-bold gap-3 sm:gap-16 text-center">
              <div className="space-y-3">
                <p className="text-xl md:text-2xl font-semibold text-[var(--color-black)]">
                  6.9” or 6.3”
                </p>
                <p className="text-[var(--color-white)]/60">
                  Super Retina XDR display
                </p>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/iphone_17_promax_camera__.png"
                      alt="iPhone 17 Pro Camera"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    48MP Pro Fusion camera system<br />
                    48MP Fusion Main<br />
                    48MP Fusion Ultra Wide<br />
                    48MP Fusion Telephoto
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/chip_a19pro.png"
                      alt="A19 Pro Chip"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    A19 Pro chip <br />
                    6-core GPU with Neural Accelerators
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/battery_.png"
                      alt="Battery"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    Up to 39 hours video playback
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 relative">
                    <Image
                      src="/img/BuyImages/apple_intelligence.png"
                      alt="Apple Intelligence"
                      fill
                      className="object-contain"
                      sizes="48px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    Apple Intelligence
                  </p>
                </div>

                <p className="text-[var(--color-black)]/60 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-normal">
                  The innovative design for iPhone 17 Pro delivers exceptional
                  durability, breakthrough battery life, and unlocks the
                  extraordinary power of the A19 Pro chip. The 48MP Pro Fusion
                  camera system has the longest iPhone Telephoto ever with 8x
                  optical zoom and smarter group selfies with the new Center Stage
                  camera. Helpful Apple Intelligence tools like Clean Up and more.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xl md:text-2xl font-semibold text-[var(--color-black)]">
                  6.5”
                </p>
                <p className="text-[var(--color-white)]/60">
                  Super Retina XDR display
                </p>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/17proairsacm.png"
                      alt="iPhone Air Camera"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    48MP Fusion camera system<br />
                    48MP Fusion Main<br />
                    —<br />
                    —
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/chip_a19pro.png"
                      alt="A19 Pro Chip"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    A19 Pro chip <br />
                    5-core GPU with Neural Accelerators
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-10 h-10 relative">
                    <Image
                      src="/img/BuyImages/battery_.png"
                      alt="Battery"
                      fill
                      className="object-contain"
                      sizes="40px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    Up to 27 hours video playback
                  </p>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <div className="w-12 h-12 relative">
                    <Image
                      src="/img/BuyImages/apple_intelligence.png"
                      alt="Apple Intelligence"
                      fill
                      className="object-contain"
                      sizes="48px"
                    />
                  </div>
                  <p className="text-[var(--color-black)]/70">
                    Apple Intelligence
                  </p>
                </div>

                <p className="text-[var(--color-black)]/60 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-normal">
                  iPhone Air is the thinnest iPhone ever, powered by the A19 Pro
                  chip. It’s more durable than ever, featuring Ceramic Shield 2 and
                  a titanium frame. The 48MP camera brings next-gen portraits and
                  a 6.5-inch ProMotion display up to 120Hz. All-day battery life and
                  Apple Intelligence make it more capable than ever.
                </p>
              </div>
            </div>

            <div className="mt-12">
              <button className="bg-gray-200 hover:bg-gray-300 text-[var(--color-black)] font-medium px-6 py-3 rounded-full transition">
                Compare all iPhone models &gt;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
