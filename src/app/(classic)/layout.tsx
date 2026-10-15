import Footer from "@/components/partials/footer";

/**
 * Layout of the iPhone 17 Pro design. The folder name is in brackets, so it is
 * not part of the URL and the page stays at "/".
 */
export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
