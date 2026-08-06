import { DELIVERY_STEPS } from "@/lib/mock-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

export function DeliverySteps() {
  return (
    <section id="delivery" className="scroll-mt-24 border-y-[3px] border-ink bg-teal">
      <Reveal stagger className="mx-auto max-w-[1500px] px-4 py-14 md:px-6">
        <div className="[&_h2]:text-bone">
          <SectionHeading kicker="No mystery" title="How delivery works" />
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {DELIVERY_STEPS.map((s, i) => (
            <RevealItem key={s.title}>
              <div className="relative h-full rounded-[5px] border-ink-3 bg-bone p-6 shadow-box-lg">
                <span className="absolute -right-3 -top-4 grid h-12 w-12 place-items-center rounded-full border-ink-3 bg-gold font-display text-2xl text-ink shadow-box-sm">
                  {i + 1}
                </span>
                <h3 className="text-2xl text-ink">{s.title}</h3>
                <p className="mt-2 text-sm font-medium text-ink-soft">{s.body}</p>
              </div>
            </RevealItem>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
