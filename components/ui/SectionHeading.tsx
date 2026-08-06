import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Shelf-edge label: a heading that reads like shop signage, with an optional
// "see all" shelf tag on the right.
export function SectionHeading({
  kicker,
  title,
  href,
  hrefLabel = "See all",
}: {
  kicker?: string;
  title: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {kicker && (
          <span className="mb-1 inline-block rounded-[3px] bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
            {kicker}
          </span>
        )}
        <h2 className="text-shelf text-ink">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border-ink-2 bg-bone px-3 py-2 text-xs font-bold uppercase tracking-wide shadow-box-sm transition-transform hover:-translate-y-0.5"
        >
          {hrefLabel}
          <ArrowRight width={15} height={15} strokeWidth={3} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
