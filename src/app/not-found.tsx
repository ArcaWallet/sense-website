import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { EmptyScan } from "@/components/EmptyScan";

export const metadata: Metadata = {
  title: "Page not found",
};

// Unmatched URLs render here, outside the (site) layout, so this page brings its own Nav and <main>. No footer on 404s.
export default function NotFound() {
  return (
    <>
      <Nav darkTop />
      <main id="main" className="flex flex-1 flex-col">
        <EmptyScan />
      </main>
    </>
  );
}
