import Link from "next/link";
import { PLATFORMS } from "@/lib/mock-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const TONES = [
  "bg-flame text-bone",
  "bg-teal text-bone",
  "bg-grape text-bone",
  "bg-gold text-ink",
  "bg-ink text-bone",
  "bg-flame-deep text-bone",
];

export function PlatformRow() {
  return (
    <Reveal stagger className="mx-auto max-w-[1500px] px-4 md:px-6">
      <SectionHeading kicker="Browse" title="Pick your platform" href="/catalog" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {PLATFORMS.map((p, i) => (
          <RevealItem key={p}>
            <Link
              href={`/catalog?platform=${encodeURIComponent(p)}`}
              className={`group flex h-24 flex-col justify-between rounded-[4px] border-ink-3 p-3 shadow-box transition-transform hover:-translate-y-1 hover:-translate-x-0.5 ${TONES[i % TONES.length]}`}
            >
              <span className="text-2xl leading-none font-display uppercase">{p}</span>
              <span className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                Shop keys →
              </span>
            </Link>
          </RevealItem>
        ))}
      </div>
    </Reveal>
  );
}
