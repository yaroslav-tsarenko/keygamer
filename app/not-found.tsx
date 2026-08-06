import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { GAMES } from "@/lib/mock-data";
import { ProductCard } from "@/components/ui/ProductCard";

export default function NotFound() {
  const picks = GAMES.filter((g) => g.wasPrice).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-16 md:px-6 md:py-24">
      <div className="text-center">
        <p className="font-display text-mega leading-none text-flame [text-shadow:4px_4px_0_var(--color-ink)]">
          404
        </p>
        <h1 className="mt-4 text-giant text-ink">Empty shelf</h1>
        <p className="mx-auto mt-3 max-w-md text-lg font-semibold text-ink-soft">
          This page sold out or never existed. The key you&apos;re after isn&apos;t
          on this shelf — but the rest of the shop is stocked.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="flame" size="lg">
            Back to the shop floor
          </ButtonLink>
          <ButtonLink href="/catalog" variant="ink" size="lg">
            Browse all keys
          </ButtonLink>
        </div>
      </div>

      <div className="mt-16">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-shelf text-ink">While you&apos;re here</h2>
          <Link href="/catalog?deals=1" className="text-xs font-bold uppercase tracking-wide text-ink underline-offset-4 hover:underline">
            More deals
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
          {picks.map((g) => (
            <ProductCard key={g.slug} game={g} />
          ))}
        </div>
      </div>
    </div>
  );
}
