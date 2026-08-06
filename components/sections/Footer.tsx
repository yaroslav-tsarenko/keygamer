import Link from "next/link";
import { Gamepad2, Zap } from "lucide-react";
import { PLATFORMS } from "@/lib/mock-data";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All keys", href: "/catalog" },
      { label: "Deals", href: "/catalog?deals=1" },
      { label: "Pre-orders", href: "/catalog?kind=Pre-order" },
      { label: "Gift cards", href: "/catalog?kind=Gift+card" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support & FAQ", href: "/faq" },
      { label: "How delivery works", href: "/#delivery" },
      { label: "Regions explained", href: "/faq" },
      { label: "Refunds", href: "/faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/auth" },
      { label: "Create account", href: "/auth" },
      { label: "Your cart", href: "/cart" },
      { label: "Order history", href: "/auth" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t-[3px] border-ink bg-ink text-bone">
      <div className="mx-auto max-w-[1500px] px-4 py-14 md:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-[4px] bg-flame text-bone">
                <Gamepad2 width={22} height={22} strokeWidth={2.5} />
              </span>
              <span className="font-display text-3xl">DROPKEY</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-bone/70">
              A shop floor for digital game keys. Buy a code, redeem it, keep the
              game. Every key sold once, delivered in a minute.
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
          {PLATFORMS.map((p) => (
            <span
              key={p}
              className="rounded-[3px] border border-bone/25 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-bone/80"
            >
              {p}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-bone/50 md:flex-row">
          <p>© {new Date().getFullYear()} Dropkey. Demo storefront — titles and prices are invented.</p>
          <p className="flex gap-4">
            <Link href="/faq" className="hover:text-bone">Terms</Link>
            <Link href="/faq" className="hover:text-bone">Privacy</Link>
            <Link href="/faq" className="hover:text-bone">Cookies</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
