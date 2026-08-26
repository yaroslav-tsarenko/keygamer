import { KeyRound } from "lucide-react";

// Blistartek Keys wordmark: a hard-shadowed key tile + condensed display type.
// `tone` switches the wordmark colour for dark (footer) vs light surfaces.
export function Logo({
  size = "md",
  tone = "ink",
}: {
  size?: "sm" | "md" | "lg";
  tone?: "ink" | "bone";
}) {
  const tile =
    size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const icon = size === "lg" ? 24 : size === "sm" ? 18 : 20;
  const text =
    size === "lg" ? "text-3xl" : size === "sm" ? "text-xl" : "text-2xl";
  const word = tone === "bone" ? "text-bone" : "text-ink";

  return (
    <span className="flex items-center gap-2">
      <span
        className={`grid ${tile} place-items-center rounded-[4px] border-ink-2 bg-flame text-bone shadow-box-sm`}
      >
        <KeyRound width={icon} height={icon} strokeWidth={2.5} />
      </span>
      <span className={`font-display leading-none tracking-tight ${text} ${word}`}>
        BLISTARTEK<span className="text-flame">KEYS</span>
      </span>
    </span>
  );
}
