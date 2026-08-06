"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Rail({
  children,
  ariaLabel,
}: {
  children: ReactNode;
  ariaLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.85, 640), behavior: "smooth" });
  };

  // mouse drag-to-scroll (touch already scrolls natively)
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current.down || !ref.current) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.startLeft - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
  };
  // block click if it was a drag
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nudge(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nudge(-1);
    }
  };

  return (
    <div className="relative">
      {/* desktop arrows */}
      <button
        type="button"
        onClick={() => nudge(-1)}
        disabled={atStart}
        aria-label="Scroll left"
        className="absolute -left-3 top-[38%] z-20 hidden h-11 w-11 place-items-center rounded-full border-ink-3 bg-bone text-ink shadow-box-sm transition-transform hover:-translate-y-0.5 disabled:opacity-0 md:grid"
      >
        <ChevronLeft strokeWidth={3} />
      </button>
      <button
        type="button"
        onClick={() => nudge(1)}
        disabled={atEnd}
        aria-label="Scroll right"
        className="absolute -right-3 top-[38%] z-20 hidden h-11 w-11 place-items-center rounded-full border-ink-3 bg-bone text-ink shadow-box-sm transition-transform hover:-translate-y-0.5 disabled:opacity-0 md:grid"
      >
        <ChevronRight strokeWidth={3} />
      </button>

      <div
        ref={ref}
        role="group"
        aria-label={ariaLabel}
        tabIndex={0}
        onScroll={sync}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
        className="no-scrollbar rail-snap flex gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 -mx-4 [touch-action:pan-y] md:cursor-grab md:active:cursor-grabbing"
      >
        {children}
      </div>
    </div>
  );
}
