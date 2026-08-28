import Link from "next/link";
import { Zap } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { PaymentMarks } from "@/components/ui/PaymentMarks";
import { SITE, COMPANY, FOOTER_PLATFORMS } from "@/lib/site-config";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All keys", href: "/catalog" },
      { label: "Deals", href: "/catalog?deals=1" },
      { label: "Pre-orders", href: "/catalog?q=pre-order" },
      { label: "Gift cards", href: "/catalog?q=gift+card" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support & FAQ", href: "/faq" },
      { label: "How delivery works", href: "/#delivery" },
      { label: "Contact us", href: "/contact" },
      { label: "Refunds & cancellation", href: "/legal/refunds" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/legal/terms" },
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Digital Delivery", href: "/legal/delivery" },
      { label: "Acceptable Use", href: "/legal/acceptable-use" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t-[3px] border-ink bg-ink text-bone">
      <div className="mx-auto max-w-[1500px] px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo tone="bone" />
            <p className="mt-4 max-w-xs text-sm text-bone/70">
              A shop floor for digital game keys. Buy a code, redeem it, keep the
              game. Every key verified, delivered in a minute.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-[3px] bg-flame px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
              <Zap width={13} height={13} strokeWidth={3} /> Instant delivery
            </p>
          </div>

          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="text-sm tracking-wider text-gold">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-bone/75 underline-offset-4 hover:text-bone hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-bone/15 pt-6">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-bone/60">
            Keys for
          </span>
          {FOOTER_PLATFORMS.map((p) => (
            <span
              key={p}
              className="rounded-[3px] border border-bone/25 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-bone/80"
            >
              {p}
            </span>
          ))}
        </div>

        {/* legal entity + payment marks */}
        <div className="mt-8 flex flex-col gap-6 border-t border-bone/15 pt-6 md:flex-row md:items-end md:justify-between">
          <div className="text-xs leading-relaxed text-bone/60">
            <p className="font-bold text-bone/80">{COMPANY.legalName}</p>
            <p>Registration number: {COMPANY.regNumber}</p>
            <p>{COMPANY.address}</p>
            <p>
              <a href={`mailto:${COMPANY.email}`} className="hover:text-bone">
                {COMPANY.email}
              </a>
            </p>
          </div>
          <PaymentMarks />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-bone/50 md:flex-row">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
            Trading as {SITE.name}.
          </p>
          <p className="flex flex-wrap gap-4">
            <Link href="/legal/cookies" className="hover:text-bone">Cookies</Link>
            <Link href="/legal/refunds" className="hover:text-bone">Refunds</Link>
            <Link href="/legal/complaints" className="hover:text-bone">Complaints</Link>
            <Link href="/legal/accessibility" className="hover:text-bone">Accessibility</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
