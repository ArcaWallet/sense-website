import { Nav, NavProvider } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <NavProvider>
      <Nav />
      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
    </NavProvider>
  );
}
