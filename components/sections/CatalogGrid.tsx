"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Game } from "@/lib/mock-data";
import { ProductCard } from "@/components/ui/ProductCard";

const SORTS = ["Most popular", "Price: low to high", "Price: high to low", "Biggest discount", "Newest"];

const STEP = 12;

export function CatalogGrid({ games }: { games: Game[] }) {
  const [visible, setVisible] = useState(STEP);
  const [sort, setSort] = useState(SORTS[0]);

  const shown = games.slice(0, visible);

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">
          {games.length} titles
        </p>
        {/* sort — visual only */}
        <label className="flex items-center gap-2 rounded-[3px] border-ink-2 bg-bone px-3 py-2 text-sm font-bold shadow-box-sm">
          <span className="uppercase tracking-wide text-ink-soft">Sort</span>
          <span className="relative flex items-center">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="appearance-none bg-transparent pr-6 font-bold outline-none"
              aria-label="Sort products"
            >
              {SORTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <ChevronDown width={16} height={16} strokeWidth={3} className="pointer-events-none absolute right-0" />
          </span>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 xl:grid-cols-4">
        {shown.map((g, i) => (
          <ProductCard key={`${g.slug}-${i}`} game={g} />
        ))}
      </div>

      {visible < games.length && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + STEP)}
            className="rounded-[3px] border-ink-3 bg-ink px-8 py-3.5 text-base font-bold uppercase tracking-wide text-bone shadow-box-flame transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Load more keys
          </button>
        </div>
      )}
    </div>
  );
}
