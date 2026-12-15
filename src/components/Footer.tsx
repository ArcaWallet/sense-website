"use client";

import { usePathname } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { ComingSoon } from "@/components/ComingSoon";

// The full orange footer closes the homepage pitch; every other page (the blog)
// gets a compact ink sign-off so it ends the article instead of taking it over.
export function Footer() {
  const pathname = usePathname();
  return pathname === "/" ? <FullFooter /> : <CompactFooter />;
}

function FullFooter() {
  return (
    <footer data-site-footer className="relative overflow-hidden bg-flame px-[5vw] pt-[64px] pb-[36px] text-center text-white md:pt-[120px] md:pb-[44px]">
      <div className="absolute left-1/2 bottom-[-420px] -ml-[550px] h-[1100px] w-[1100px] rounded-full border-[28px] border-white/18" />
      <div className="absolute left-1/2 bottom-[-300px] -ml-[390px] h-[780px] w-[780px] rounded-full border-[28px] border-white/14" />

      <Reveal className="relative">
        <h2 className="m-0 mx-auto max-w-[900px] text-[clamp(38px,6vw,86px)] leading-[0.94] tracking-[-0.05em] font-bold">
          If it has a barcode, it belongs in Sense.
        </h2>
        <ComingSoon tone="flame" size="lg" label="Coming soon to iOS" className="mt-[38px]" />
        <p className="mt-[14px] text-[14px] text-ink">Free at launch</p>
      </Reveal>

      <div className="relative mt-[56px] flex flex-wrap items-center justify-center gap-[14px] border-t border-white/28 pt-[22px] md:mt-[96px]">
        <span className="relative top-[0.27em] font-brand text-[26px] leading-none">sense</span>
        <span aria-hidden="true" className="h-[18px] w-px bg-white/45" />
        <span className="text-[14.5px] font-semibold tracking-[-0.01em] text-ink">
          Makes Sense LLC · © 2026
        </span>
      </div>
    </footer>
  );
}

function CompactFooter() {
  return (
    <footer data-site-footer className="bg-ink px-[5vw] pt-[40px] pb-[24px] text-bone md:pt-[48px] md:pb-[28px]">
      <div className="flex flex-wrap items-center justify-between gap-x-[24px] gap-y-[18px]">
        <p className="m-0 text-[22px] leading-[1.1] font-bold tracking-[-0.03em] md:text-[26px]">
          If it has a barcode, it belongs in <span className="text-flame">Sense</span>.
        </p>
        <ComingSoon tone="dark" size="md" label="Coming soon to iOS" />
      </div>

      <div className="mt-[28px] flex flex-wrap items-center gap-[12px] border-t border-bone/14 pt-[16px]">
        <span className="relative top-[0.27em] font-brand text-[22px] leading-none">sense</span>
        <span aria-hidden="true" className="h-[16px] w-px bg-bone/30" />
        <span className="text-[14px] font-semibold tracking-[-0.01em] text-bone-muted">
          Makes Sense LLC · © 2026
        </span>
      </div>
    </footer>
  );
}
