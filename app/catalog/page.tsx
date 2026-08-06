import type { Metadata } from "next";
import { GAMES } from "@/lib/mock-data";
import { FilterAside, FilterSheet } from "@/components/sections/FilterRail";
import { CatalogGrid } from "@/components/sections/CatalogGrid";

export const metadata: Metadata = {
  title: "Catalog — Dropkey",
  description: "Browse every game key and digital code on the Dropkey shop floor.",
};

// Pad the static set so the grid feels like a deep catalog.
const CATALOG = [...GAMES, ...GAMES, ...GAMES];

export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-10">
      <header className="mb-6">
        <span className="inline-block rounded-[3px] bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
          The shelf
        </span>
        <h1 className="mt-2 text-giant text-ink">All keys</h1>
        <p className="mt-2 max-w-xl font-semibold text-ink-soft">
          Every Steam, Epic, Xbox, PlayStation, Nintendo and GOG code we stock.
          Filter the wall down to the deal you came for.
        </p>
      </header>

      {/* mobile filter trigger sits above the grid */}
      <div className="mb-5 lg:hidden">
        <FilterSheet />
      </div>

      <div className="flex gap-8">
        <FilterAside />
        <div className="min-w-0 flex-1">
          <CatalogGrid games={CATALOG} />
        </div>
      </div>
    </div>
  );
}
