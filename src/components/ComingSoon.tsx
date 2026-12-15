// A status, not a button: outlined, no fill or hover, so it never reads as clickable.
// When pre-orders open, swap this for a filled flame link in the same spots.

type Tone = "dark" | "light" | "flame";
type Size = "sm" | "md" | "lg";

const toneClass: Record<Tone, string> = {
  dark: "border-bone/35 text-bone",
  light: "border-ink/35 text-ink",
  flame: "border-ink/55 text-ink",
};

const sizeClass: Record<Size, { pill: string; dot: string }> = {
  sm: { pill: "gap-[7px] border px-[13px] py-[7px] text-[12.5px]", dot: "h-[6px] w-[6px]" },
  md: { pill: "gap-[9px] border-[1.5px] px-[18px] py-[11px] text-[15px]", dot: "h-[7px] w-[7px]" },
  lg: { pill: "gap-[10px] border-[1.5px] px-[24px] py-[15px] text-[17px]", dot: "h-[8px] w-[8px]" },
};

export function ComingSoon({
  tone = "dark",
  size = "md",
  label = "Coming soon",
  className = "",
}: {
  tone?: Tone;
  size?: Size;
  label?: string;
  className?: string;
}) {
  const s = sizeClass[size];
  // On the flame footer an orange dot would vanish, so it turns ink and stays still.
  const dot =
    tone === "flame"
      ? "bg-ink"
      : "bg-flame animate-[status-pulse_1.8s_ease-out_infinite] motion-reduce:animate-none";

  return (
    <span
      className={`inline-flex items-center rounded-full font-bold whitespace-nowrap ${s.pill} ${toneClass[tone]} ${className}`}
    >
      <span aria-hidden="true" className={`flex-none rounded-full ${s.dot} ${dot}`} />
      {label}
    </span>
  );
}
