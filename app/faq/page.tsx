import type { Metadata } from "next";
import { MessageCircle, Mail, Clock } from "lucide-react";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Support & FAQ — Dropkey",
  description: "Answers on delivery, regions, redeeming keys and refunds.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8 md:px-6 md:py-10">
      <header className="mb-8">
        <span className="inline-block rounded-[3px] bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
          Help desk
        </span>
        <h1 className="mt-2 text-giant text-ink">Support</h1>
        <p className="mt-2 max-w-xl font-semibold text-ink-soft">
          The short answers to how keys, regions and refunds work. Can&apos;t find
          it? The counter&apos;s open.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:gap-10">
        <FaqAccordion />

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[6px] border-ink-3 bg-ink p-6 text-bone shadow-box-flame">
            <MessageCircle width={30} height={30} strokeWidth={2.5} className="text-gold" />
            <h2 className="mt-3 text-2xl text-bone">Still stuck?</h2>
            <p className="mt-2 text-sm text-bone/75">
              Message the support desk with your order number. Real people, quick
              replies, no bot maze.
            </p>

            <ul className="mt-5 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail width={17} height={17} className="text-gold" />
                <span className="font-semibold">help@dropkey.example</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock width={17} height={17} className="text-gold" />
                <span className="font-semibold">Replies within 2 hours, 7 days a week</span>
              </li>
            </ul>

            <ButtonLink href="/auth" variant="gold" size="md" className="mt-6 w-full">
              Open a ticket
            </ButtonLink>
            <p className="mt-3 text-center text-xs text-bone/50">
              Demo contact card — links don&apos;t send.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
