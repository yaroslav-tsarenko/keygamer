"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Zap } from "lucide-react";
import type { Game } from "@/lib/mock-data";
import { discountPct } from "@/lib/mock-data";
import { PosterArt } from "./PosterArt";
import { PriceTag } from "./PriceTag";
import { PriceSticker } from "./PriceSticker";
import { Badge } from "./Badge";

export function ProductCard({
  game,
  className = "",
}: {
  game: Game;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const pct = discountPct(game);

  return (
    <motion.div
      initial="rest"
      animate="rest"
      whileHover="lift"
      whileFocus="lift"
      variants={{ rest: {}, lift: {} }}
      className={`group relative ${className}`}
    >
      <Link
        href={`/product/${game.slug}`}
        className="block outline-none"
        aria-label={`${game.title} — ${game.platform}, ${game.region}`}
      >
        <motion.div
          variants={{
            rest: { y: 0 },
            lift: reduce ? { y: 0 } : { y: -8 },
          }}
          transition={{ type: "spring", stiffness: 420, damping: 20 }}
          className="relative rounded-[4px] border-ink-3 bg-ink shadow-box overflow-hidden"
        >
          {/* cover, ratio reserved to prevent layout shift */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink">
            <PosterArt game={game} className="h-full w-full" />

            {/* kind ribbon for non-games */}
            {game.kind !== "Game" && (
              <div className="absolute left-0 top-8">
                <Badge tone="teal" className="rounded-l-none shadow-box-sm">
                  {game.kind}
                </Badge>
              </div>
            )}

            {/* in-stock flash */}
            <div className="absolute bottom-[108px] right-2">
              <Badge tone="flame" className="shadow-box-sm">
                <Zap width={11} height={11} strokeWidth={3} /> Instant
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* body sits on the shelf under the box */}
        <div className="mt-3 px-0.5">
          <h3 className="text-lg leading-none line-clamp-1">{game.title}</h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-ink-soft">
            {game.platform} · {game.region}
          </p>
          <div className="mt-2">
            <PriceTag price={game.price} wasPrice={game.wasPrice} size="sm" />
          </div>
        </div>
      </Link>

      {/* signature sticker — lags the card lift, sits off-grid over the corner */}
      {pct > 0 && (
        <motion.div
          className="pointer-events-none absolute -right-2 -top-3 z-10"
          variants={{
            rest: { y: 0, rotate: 0 },
            lift: reduce ? { y: 0 } : { y: -14, rotate: -2 },
          }}
          transition={{ type: "spring", stiffness: 180, damping: 12, delay: 0.04 }}
        >
          <PriceSticker pct={pct} slug={game.slug} size="md" />
        </motion.div>
      )}
    </motion.div>
  );
}
