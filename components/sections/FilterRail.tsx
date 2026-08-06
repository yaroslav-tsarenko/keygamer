"use client";

import { useState } from "react";
import { ChevronDown, X, SlidersHorizontal } from "lucide-react";
import { PLATFORMS, GENRES, REGIONS, KINDS } from "@/lib/mock-data";

// Visual-only filters. State is local so the controls feel alive, but they do
// not narrow the grid — a developer wires these to real query params later.
function Group({
  title,
  options,
  defaultOpen = true,
}: {
  title: string;
  options: string[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b-2 border-ink/15 py-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-lg text-ink">{title}</span>
        <ChevronDown
          width={18}
          height={18}
          strokeWidth={3}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="mt-3 flex flex-col gap-2">
          {options.map((o) => (
            <li key={o}>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                <input
                  type="checkbox"
                  className="h-4 w-4 shrink-0 accent-flame"
                />
                {o}
              </label>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Body() {
  return (
    <div>
      <Group title="Platform" options={PLATFORMS} />
      <Group title="Genre" options={GENRES} />
      <Group title="Type" options={KINDS} />
      <Group title="Region" options={REGIONS} />
      <div className="border-b-2 border-ink/15 py-3">
        <span className="text-lg text-ink">Price</span>
        <input type="range" min={0} max={70} defaultValue={45} className="mt-3 w-full accent-flame" aria-label="Max price" />
        <div className="mt-1 flex justify-between text-xs font-bold text-ink-soft">
          <span>$0</span>
          <span>$70+</span>
        </div>
      </div>
      <div className="py-3">
        <span className="text-lg text-ink">Discount</span>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Any", "10%+", "25%+", "50%+", "75%+"].map((d, i) => (
            <button
              key={d}
              type="button"
              className={`rounded-[3px] border-ink-2 px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-box-sm ${
                i === 0 ? "bg-ink text-bone" : "bg-bone text-ink"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FilterAside() {
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-28 rounded-[5px] border-ink-3 bg-card p-4 shadow-box">
        <div className="mb-1 flex items-center gap-2">
          <SlidersHorizontal width={18} height={18} strokeWidth={2.5} />
          <h2 className="text-xl text-ink">Filters</h2>
        </div>
        <Body />
        <button
          type="button"
          className="mt-4 w-full rounded-[3px] border-ink-2 bg-bone px-3 py-2 text-sm font-bold uppercase tracking-wide shadow-box-sm"
        >
          Clear all
        </button>
      </div>
    </aside>
  );
}

export function FilterSheet() {
  const [sheet, setSheet] = useState(false);

  return (
    <>
      {/* mobile trigger */}
      <button
        type="button"
        onClick={() => setSheet(true)}
        className="inline-flex items-center gap-2 rounded-[3px] border-ink-2 bg-ink px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-bone shadow-box-sm lg:hidden"
      >
        <SlidersHorizontal width={16} height={16} strokeWidth={2.5} /> Filters
      </button>

      {/* mobile bottom sheet */}
      {sheet && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setSheet(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-[10px] border-t-[3px] border-ink bg-paper p-5">
            <div className="sticky -top-5 -mx-5 -mt-5 mb-2 flex items-center justify-between border-b-2 border-ink bg-paper px-5 py-3">
              <h2 className="text-2xl text-ink">Filters</h2>
              <button
                type="button"
                onClick={() => setSheet(false)}
                aria-label="Close filters"
                className="grid h-10 w-10 place-items-center rounded-[4px] border-ink-2 bg-bone shadow-box-sm"
              >
                <X strokeWidth={2.5} />
              </button>
            </div>
            <Body />
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSheet(false)}
                className="flex-1 rounded-[3px] border-ink-2 bg-bone px-3 py-3 text-sm font-bold uppercase tracking-wide shadow-box-sm"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setSheet(false)}
                className="flex-[2] rounded-[3px] border-ink-2 bg-flame px-3 py-3 text-sm font-bold uppercase tracking-wide text-bone shadow-box"
              >
                Show results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
