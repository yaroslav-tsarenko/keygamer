"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2, Tag, ShoppingBag, ArrowRight } from "lucide-react";
import { MOCK_CART, getGame, money, discountPct } from "@/lib/mock-data";
import { PosterArt } from "@/components/ui/PosterArt";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";

interface Line {
  slug: string;
  qty: number;
}

export function CartView() {
  const [lines, setLines] = useState<Line[]>(MOCK_CART);
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState<string | null>(null);

  const items = lines
    .map((l) => ({ line: l, game: getGame(l.slug)! }))
    .filter((x) => x.game);

  const subtotal = items.reduce((s, x) => s + x.game.price * x.line.qty, 0);
  const listTotal = items.reduce(
    (s, x) => s + (x.game.wasPrice ?? x.game.price) * x.line.qty,
    0,
  );
  const savedOnDeals = listTotal - subtotal;
  const promoOff = applied ? subtotal * 0.1 : 0;
  const total = subtotal - promoOff;

  const setQty = (slug: string, qty: number) =>
    setLines((ls) => ls.map((l) => (l.slug === slug ? { ...l, qty } : l)));
  const remove = (slug: string) =>
    setLines((ls) => ls.filter((l) => l.slug !== slug));

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-[6px] border-ink-3 bg-gold shadow-box">
          <ShoppingBag width={38} height={38} strokeWidth={2.5} />
        </div>
        <h1 className="mt-6 text-giant text-ink">Cart&apos;s empty</h1>
        <p className="mx-auto mt-3 max-w-sm font-semibold text-ink-soft">
          Nothing on the counter yet. The shelf is deep and half of it&apos;s on
          sale — go grab a key.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/catalog" variant="flame" size="lg">
            Browse the shelf
          </ButtonLink>
          <ButtonLink href="/catalog?deals=1" variant="ink" size="lg">
            See today&apos;s deals
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
      {/* line items */}
      <div>
        <ul className="flex flex-col gap-4">
          {items.map(({ line, game }) => {
            const pct = discountPct(game);
            return (
              <li
                key={game.slug}
                className="flex gap-4 rounded-[5px] border-ink-3 bg-card p-3 shadow-box sm:p-4"
              >
                <Link
                  href={`/product/${game.slug}`}
                  className="w-20 shrink-0 overflow-hidden rounded-[4px] border-ink-2 bg-ink sm:w-24"
                >
                  <div className="aspect-[3/4]">
                    <PosterArt game={game} className="h-full w-full" />
                  </div>
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link href={`/product/${game.slug}`} className="block">
                        <h3 className="truncate text-lg leading-tight text-ink">{game.title}</h3>
                      </Link>
                      <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-ink-soft">
                        {game.platform} · {game.region}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <Badge tone="paper">{game.kind}</Badge>
                        {pct > 0 && <Badge tone="flame">−{pct}%</Badge>}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(game.slug)}
                      aria-label={`Remove ${game.title} from cart`}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[3px] border-ink-2 bg-bone shadow-box-sm transition-transform hover:-translate-y-0.5"
                    >
                      <Trash2 width={16} height={16} strokeWidth={2.5} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2">
                    <QtyStepper
                      initial={line.qty}
                      onChange={(n) => setQty(game.slug, n)}
                    />
                    <div className="text-right">
                      <span className="block font-body text-xl font-black tabular-nums text-ink">
                        {money(game.price * line.qty)}
                      </span>
                      {game.wasPrice && (
                        <span className="text-xs font-bold text-ink-soft line-through">
                          {money(game.wasPrice * line.qty)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <Link
          href="/catalog"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-ink underline-offset-4 hover:underline"
        >
          ← Keep browsing
        </Link>
      </div>

      {/* summary */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[6px] border-ink-3 bg-ink p-5 text-bone shadow-box-flame">
          <h2 className="text-2xl text-bone">Order summary</h2>

          {/* promo */}
          <div className="mt-4">
            <label htmlFor="promo" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-bone/70">
              Promo code
            </label>
            <div className="flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-[3px] border-2 border-bone/30 bg-ink px-3">
                <Tag width={15} height={15} className="text-gold" />
                <input
                  id="promo"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="DROP10"
                  className="w-full bg-transparent py-2 text-sm font-bold uppercase tracking-wide text-bone outline-none placeholder:text-bone/40"
                />
              </div>
              <button
                type="button"
                onClick={() => setApplied(promo.trim() ? promo.trim().toUpperCase() : "DROP10")}
                className="rounded-[3px] bg-gold px-4 py-2 text-sm font-bold uppercase tracking-wide text-ink"
              >
                Apply
              </button>
            </div>
            {applied && (
              <p className="mt-2 text-xs font-bold text-gold">
                Code {applied} applied — 10% off this order.
              </p>
            )}
          </div>

          <dl className="mt-5 flex flex-col gap-2 border-t border-bone/15 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-bone/75">Subtotal</dt>
              <dd className="font-bold tabular-nums">{money(subtotal)}</dd>
            </div>
            {savedOnDeals > 0 && (
              <div className="flex justify-between text-gold">
                <dt>Deal savings</dt>
                <dd className="font-bold tabular-nums">−{money(savedOnDeals)}</dd>
              </div>
            )}
            {promoOff > 0 && (
              <div className="flex justify-between text-gold">
                <dt>Promo ({applied})</dt>
                <dd className="font-bold tabular-nums">−{money(promoOff)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-bone/75">Delivery</dt>
              <dd className="font-bold text-teal">Instant · free</dd>
            </div>
          </dl>

          <div className="mt-4 flex items-baseline justify-between border-t border-bone/15 pt-4">
            <span className="text-xl text-bone">Total</span>
            <span className="font-display text-4xl text-gold">{money(total)}</span>
          </div>

          <ButtonLink href="/checkout" variant="flame" size="lg" className="mt-5 w-full">
            Checkout <ArrowRight width={18} height={18} strokeWidth={3} />
          </ButtonLink>
          <p className="mt-3 text-center text-xs text-bone/50">
            Keys delivered to your email the moment payment clears.
          </p>
        </div>
      </div>
    </div>
  );
}
