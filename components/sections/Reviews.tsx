import { REVIEWS } from "@/lib/mock-data";
import { StarRating } from "@/components/ui/StarRating";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

export function Reviews() {
  return (
    <Reveal stagger className="mx-auto max-w-[1500px] px-4 md:px-6">
      <SectionHeading kicker="From buyers" title="What players say" href="/faq" hrefLabel="Read more" />
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
        {REVIEWS.map((r, i) => (
          <RevealItem key={i}>
            <figure
              className="rounded-[5px] border-ink-3 bg-card p-5 shadow-box"
              style={{ rotate: `${(i % 2 === 0 ? -1 : 1) * 0.6}deg` }}
            >
              <StarRating rating={r.rating} />
              <blockquote className="mt-3 text-[15px] font-medium leading-snug text-ink">
                “{r.body}”
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-3 border-t-2 border-ink/10 pt-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border-ink-2 bg-flame font-display text-bone">
                  {r.name.charAt(0)}
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-bold text-ink">{r.name}</span>
                  <span className="block text-xs text-ink-soft">
                    {r.handle} · {r.game}
                  </span>
                </span>
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </div>
    </Reveal>
  );
}
