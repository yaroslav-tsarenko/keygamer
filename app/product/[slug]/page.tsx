import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { GAMES, getGame, relatedTo } from "@/lib/mock-data";
import { PosterArt } from "@/components/ui/PosterArt";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { ProductBuyBox } from "@/components/sections/ProductBuyBox";
import { ProductTabs } from "@/components/sections/ProductTabs";
import { Rail } from "@/components/ui/Rail";
import { ProductCard } from "@/components/ui/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function generateStaticParams() {
  return GAMES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return { title: "Not found — Dropkey" };
  return {
    title: `${game.title} key — Dropkey`,
    description: game.tagline,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  const related = relatedTo(game);

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-10">
      {/* breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-xs font-bold uppercase tracking-wide text-ink-soft">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight width={13} height={13} strokeWidth={3} />
        <Link href="/catalog" className="hover:text-ink">Catalog</Link>
        <ChevronRight width={13} height={13} strokeWidth={3} />
        <span className="text-ink">{game.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-10 xl:grid-cols-[minmax(0,420px)_1fr]">
        {/* poster */}
        <div className="mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-[6px] border-[4px] border-ink bg-ink shadow-box-lg">
            <div className="aspect-[3/4] w-full">
              <PosterArt game={game} priority className="h-full w-full" />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge tone="ink">{game.platform}</Badge>
            <Badge tone="teal">{game.region}</Badge>
            <Badge tone="paper">{game.genre}</Badge>
            {game.kind !== "Game" && <Badge tone="grape">{game.kind}</Badge>}
          </div>
        </div>

        {/* buy column */}
        <div>
          <span className="inline-block rounded-[3px] bg-flame px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
            {game.kind} · {game.releaseYear}
          </span>
          <h1 className="mt-2 text-giant text-ink">{game.title}</h1>
          <p className="mt-2 max-w-xl text-lg font-semibold text-ink-soft">{game.tagline}</p>

          {game.reviews > 0 ? (
            <div className="mt-3">
              <StarRating rating={game.rating} reviews={game.reviews} size={16} />
            </div>
          ) : (
            <p className="mt-3 text-sm font-bold uppercase tracking-wide text-grape">
              Not rated yet — pre-order
            </p>
          )}

          <div className="mt-6 max-w-md">
            <ProductBuyBox game={game} />
          </div>

          <div className="mt-10">
            <ProductTabs game={game} />
          </div>
        </div>
      </div>

      {/* related */}
      <div className="mt-16">
        <SectionHeading kicker="You might also like" title="Related titles" href="/catalog" />
        <Rail ariaLabel="Related titles">
          {related.map((g) => (
            <ProductCard key={g.slug} game={g} className="w-[220px] shrink-0 sm:w-[240px]" />
          ))}
        </Rail>
      </div>
    </div>
  );
}
