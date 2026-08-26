import { redirect } from "next/navigation";
import { Marquee } from "@/components/sections/Marquee";
import { Hero } from "@/components/sections/Hero";
import { DealRail } from "@/components/sections/DealRail";
import { PlatformRow } from "@/components/sections/PlatformRow";
import { DeliverySteps } from "@/components/sections/DeliverySteps";
import { getHomeData } from "@/lib/catalog";
import { getCurrentUser } from "@/lib/auth";

export default async function Home() {
  // Signed-in shoppers stay inside their account rather than the public shop.
  const user = await getCurrentUser();
  if (user) redirect("/account");

  const { featured, underTen, onSteam, fresh, ticker } = await getHomeData();

  return (
    <div className="pb-20">
      {ticker.length > 0 && <Marquee items={ticker} />}
      {featured && <Hero game={featured} />}

      <div className="mt-14 space-y-16">
        <DealRail kicker="Under €10" title="Budget keys" games={underTen} href="/catalog" />
        <DealRail kicker="Fresh releases" title="New this year" games={fresh} href="/catalog" />

        <PlatformRow />

        <DealRail kicker="Most stocked" title="Popular on Steam" games={onSteam} href="/catalog?platform=Steam" />
      </div>

      <div className="mt-16">
        <DeliverySteps />
      </div>
    </div>
  );
}
