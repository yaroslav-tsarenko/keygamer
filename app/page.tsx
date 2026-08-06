import { Marquee } from "@/components/sections/Marquee";
import { Hero } from "@/components/sections/Hero";
import { DealRail } from "@/components/sections/DealRail";
import { PlatformRow } from "@/components/sections/PlatformRow";
import { DeliverySteps } from "@/components/sections/DeliverySteps";
import { Reviews } from "@/components/sections/Reviews";
import { GAMES, CATEGORIES, featuredGame } from "@/lib/mock-data";

export default function Home() {
  return (
    <div className="pb-20">
      <Marquee />
      <Hero game={featuredGame} />

      <div className="mt-14 space-y-16">
        <DealRail
          kicker="−50% and up"
          title={CATEGORIES[0].title}
          games={GAMES.filter(CATEGORIES[0].filter)}
          href="/catalog?deals=1"
        />
        <DealRail
          kicker="2025 / 2026"
          title={CATEGORIES[1].title}
          games={GAMES.filter(CATEGORIES[1].filter)}
        />

        <PlatformRow />

        <DealRail
          kicker="4.5★ and up"
          title={CATEGORIES[2].title}
          games={GAMES.filter(CATEGORIES[2].filter)}
        />
      </div>

      <div className="mt-16">
        <DeliverySteps />
      </div>

      <div className="mt-16 space-y-16">
        <DealRail
          kicker="Long haul"
          title={CATEGORIES[3].title}
          games={GAMES.filter(CATEGORIES[3].filter)}
          href="/catalog?genre=RPG"
        />
        <Reviews />
      </div>
    </div>
  );
}
