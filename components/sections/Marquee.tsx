import { TICKER } from "@/lib/mock-data";
import { Zap } from "lucide-react";

// CSS-driven marquee. Pauses on hover (see globals .marquee:hover) and holds
// still under prefers-reduced-motion. Duplicated track for a seamless loop.
export function Marquee({
  items = TICKER,
  tone = "flame",
  reverse = false,
}: {
  items?: string[];
  tone?: "flame" | "ink" | "gold";
  reverse?: boolean;
}) {
  const toneCls =
    tone === "flame"
      ? "bg-flame text-bone"
      : tone === "gold"
        ? "bg-gold text-ink"
        : "bg-ink text-bone";

  const Row = () => (
    <ul className="flex shrink-0 items-center" aria-hidden="true">
      {items.map((t, i) => (
        <li key={i} className="flex items-center whitespace-nowrap px-6 py-2 text-sm font-bold uppercase tracking-wider">
          <Zap width={14} height={14} strokeWidth={3} className="mr-3 opacity-80" />
          {t}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee group relative overflow-hidden border-y-[3px] border-ink ${toneCls}`}
    >
      <div className={`marquee-track flex w-max ${reverse ? "reverse" : ""}`}>
        <Row />
        <Row />
      </div>
      {/* accessible, static text for screen readers */}
      <p className="sr-only">Live deals: {items.join(", ")}.</p>
    </div>
  );
}
