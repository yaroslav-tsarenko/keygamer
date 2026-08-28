"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Zap, ShieldCheck, Clock } from "lucide-react";
import type { Game } from "@/lib/mock-data";
import { discountPct } from "@/lib/mock-data";
import { PosterArt } from "@/components/ui/PosterArt";
import { PriceSticker } from "@/components/ui/PriceSticker";
import { ButtonLink } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";

// The one orchestrated home load: staggered, ~500ms total, runs once on mount.
export function Hero({ game }: { game: Game }) {
  const reduce = useReducedMotion();
  const pct = discountPct(game);

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 },
    },
  };
  const item = reduce
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] as const } },
      };

  return (
    <section className="relative overflow-hidden border-b-[3px] border-ink bg-flame">
      {/* shop-wall backdrop, warm not black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #191207 0 2px, transparent 2px 16px)",
        }}
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid max-w-[1500px] items-center gap-8 px-4 py-12 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-6 md:py-16 lg:py-20"
      >
        {/* copy */}
        <div className="order-2 md:order-1">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-[3px] border-ink-2 bg-gold px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-ink shadow-box-sm">
              <Zap width={13} height={13} strokeWidth={3} /> Deal of the week
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-4 text-giant text-bone [overflow-wrap:anywhere] [text-shadow:4px_4px_0_var(--color-ink)]"
          >
            {game.title}
          </motion.h1>

          <motion.p variants={item} className="mt-3 max-w-md text-lg font-semibold text-bone/90">
            {game.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-baseline gap-3 rounded-[4px] border-ink-3 bg-bone px-4 py-2.5 shadow-box">
              <Price eur={game.price} className="font-display text-4xl text-ink" />
              {game.wasPrice && (
                <Price eur={game.wasPrice} className="font-body text-lg font-bold text-ink-soft line-through decoration-flame decoration-2" />
              )}
            </div>
            {pct > 0 && <PriceSticker pct={pct} slug={game.slug} size="lg" />}
          </motion.div>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/product/${game.slug}`} variant="ink" size="lg">
              Get key
            </ButtonLink>
            <ButtonLink href="/catalog" variant="gold" size="lg">
              Browse all deals
            </ButtonLink>
          </motion.div>

          <motion.ul variants={item} className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-bone">
            <li className="inline-flex items-center gap-2"><Clock width={16} height={16} strokeWidth={2.5} /> Delivered in a minute</li>
            <li className="inline-flex items-center gap-2"><ShieldCheck width={16} height={16} strokeWidth={2.5} /> Every key verified</li>
            <li className="inline-flex items-center gap-2"><Zap width={16} height={16} strokeWidth={2.5} /> {game.platform} · {game.region}</li>
          </motion.ul>
        </div>

        {/* poster — the boxed hero title, tilted on the shelf */}
        <motion.div
          variants={
            reduce
              ? item
              : {
                  hidden: { opacity: 0, y: 30, rotate: -6 },
                  show: {
                    opacity: 1,
                    y: 0,
                    rotate: -3,
                    transition: { type: "spring", stiffness: 120, damping: 14 },
                  },
                }
          }
          className="order-1 mx-auto w-full max-w-[560px] md:order-2 md:max-w-[720px]"
        >
          <div className="overflow-hidden rounded-[6px] border-[4px] border-ink bg-ink shadow-box-lg">
            <div className="aspect-video w-full">
              <PosterArt game={game} priority className="h-full w-full" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
