"use client";

import { ShoppingCart, Zap, ShieldCheck, Heart } from "lucide-react";
import type { Game } from "@/lib/mock-data";
import { discountPct } from "@/lib/mock-data";
import { PriceTag } from "@/components/ui/PriceTag";
import { PriceSticker } from "@/components/ui/PriceSticker";
import { QtyStepper } from "@/components/ui/QtyStepper";
import { ButtonLink } from "@/components/ui/Button";

export function ProductBuyBox({ game }: { game: Game }) {
  const pct = discountPct(game);

  return (
    <div className="rounded-[6px] border-ink-3 bg-card p-5 shadow-box-lg">
      <div className="flex items-start justify-between gap-4">
        <PriceTag price={game.price} wasPrice={game.wasPrice} size="lg" />
        {pct > 0 && <PriceSticker pct={pct} slug={game.slug} size="lg" />}
      </div>

      <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-teal">
        <Zap width={15} height={15} strokeWidth={3} />
        {game.kind === "Pre-order" ? "Key ships on launch day" : "In stock · delivered in a minute"}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <span className="text-sm font-bold uppercase tracking-wide text-ink-soft">Qty</span>
        <QtyStepper />
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <ButtonLink href="/cart" variant="flame" size="lg" className="w-full">
          <ShoppingCart width={18} height={18} strokeWidth={2.5} />
          {game.kind === "Pre-order" ? "Pre-order key" : "Add to cart"}
        </ButtonLink>
        <div className="flex gap-3">
          <ButtonLink href="/checkout" variant="ink" size="md" className="flex-1">
            Buy now
          </ButtonLink>
          <button
            type="button"
            aria-label="Save to wishlist"
            className="grid h-auto w-12 place-items-center rounded-[3px] border-ink-2 bg-bone shadow-box-sm transition-transform hover:-translate-y-0.5"
          >
            <Heart width={18} height={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <p className="mt-5 flex items-center gap-2 border-t-2 border-ink/10 pt-4 text-xs font-semibold text-ink-soft">
        <ShieldCheck width={16} height={16} strokeWidth={2.5} className="text-teal" />
        Every key verified before it ships. Bad code? We replace or refund it.
      </p>
    </div>
  );
}
