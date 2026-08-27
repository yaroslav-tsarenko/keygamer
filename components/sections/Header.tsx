"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Search, ShoppingCart, Wallet, CircleUserRound } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CurrencySwitcher } from "@/components/ui/CurrencySwitcher";
import { Price } from "@/components/ui/Price";
import { useCart } from "@/components/ui/CartProvider";

const NAV = [
  { href: "/catalog", label: "Catalog" },
  { href: "/catalog?deals=1", label: "Deals" },
  { href: "/faq", label: "Support" },
];

interface Me {
  firstName: string;
  balanceEur: number;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { count: cartCount } = useCart();

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    setOpen(false);
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
  }

  // Hydrate auth state on mount so storefront pages stay statically rendered.
  useEffect(() => {
    let active = true;
    fetch("/api/me")
      .then((r) => r.json())
      .then((d) => {
        if (active) setMe(d.user ?? null);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const homeHref = me ? "/account" : "/";

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-paper/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-4 py-3 md:px-6">
        {/* logo — lit marquee tile; goes to the dashboard when signed in */}
        <Link href={homeHref} className="shrink-0" aria-label={me ? "Your account" : "Blistartek Keys home"}>
          <Logo />
        </Link>

        {/* desktop search */}
        <form onSubmit={search} className="ml-2 hidden flex-1 items-center gap-2 rounded-[4px] border-ink-2 bg-bone px-3 py-2 shadow-box-sm md:flex">
          <button type="submit" aria-label="Search" className="shrink-0 text-ink-soft">
            <Search width={18} height={18} />
          </button>
          <input
            type="search"
            name="q"
            placeholder="Search 120,000+ keys — try “Ashfall”"
            className="w-full bg-transparent text-sm font-medium outline-none placeholder:text-ink-soft/70"
            aria-label="Search the store"
          />
        </form>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {NAV.map((n) => {
            const active = pathname === n.href.split("?")[0];
            return (
              <Link
                key={n.label}
                href={n.href}
                className={`rounded-[3px] px-3 py-2 text-sm font-bold uppercase tracking-wide transition-colors ${
                  active ? "bg-ink text-bone" : "text-ink hover:bg-ink/10"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        {/* currency */}
        <CurrencySwitcher />

        {/* cart */}
        <Link
          href="/cart"
          className="relative grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border-ink-2 bg-gold text-ink shadow-box-sm transition-transform hover:-translate-y-0.5"
          aria-label={`Cart, ${cartCount} items`}
        >
          <ShoppingCart width={19} height={19} strokeWidth={2.5} />
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full border-2 border-ink bg-flame px-1 text-[11px] font-black leading-none text-bone">
              {cartCount}
            </span>
          )}
        </Link>

        {/* account (desktop) — balance chip + explicit account icon when signed
            in, else sign-in CTA */}
        {me ? (
          <>
            <Link
              href="/account"
              className="hidden shrink-0 items-center gap-2 rounded-[3px] border-ink-2 bg-ink px-3 py-2 text-sm font-bold uppercase tracking-wide text-bone shadow-box-sm md:inline-flex"
              aria-label="Your balance"
            >
              <Wallet width={15} height={15} strokeWidth={2.5} className="text-gold" />
              <Price eur={me.balanceEur} className="tabular-nums text-gold" />
            </Link>
            <Link
              href="/account"
              className="hidden shrink-0 place-items-center rounded-[4px] border-ink-2 bg-teal text-bone shadow-box-sm transition-transform hover:-translate-y-0.5 md:grid md:h-10 md:w-10"
              aria-label="Your account"
              title="Your account"
            >
              <CircleUserRound width={20} height={20} strokeWidth={2.5} />
            </Link>
          </>
        ) : (
          <Link
            href="/auth"
            className="hidden shrink-0 rounded-[3px] border-ink-2 bg-ink px-3 py-2 text-sm font-bold uppercase tracking-wide text-bone shadow-box-sm md:inline-block"
          >
            Sign in
          </Link>
        )}

        {/* mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border-ink-2 bg-bone text-ink shadow-box-sm md:hidden"
        >
          <Menu strokeWidth={2.5} />
        </button>
      </div>

      {/* mobile search row */}
      <div className="border-t-2 border-ink/15 px-4 py-2 md:hidden">
        <form onSubmit={search} className="flex items-center gap-2 rounded-[4px] border-ink-2 bg-bone px-3 py-2">
          <button type="submit" aria-label="Search" className="shrink-0 text-ink-soft">
            <Search width={16} height={16} />
          </button>
          <input
            type="search"
            name="q"
            placeholder="Search keys…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft/70"
            aria-label="Search the store"
          />
        </form>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-ink/60"
          />
          <div className="absolute right-0 top-0 h-full w-[82%] max-w-xs border-l-[3px] border-ink bg-paper p-5">
            <div className="flex items-center justify-between">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-[4px] border-ink-2 bg-bone shadow-box-sm"
              >
                <X strokeWidth={2.5} />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-2">
              {NAV.map((n) => (
                <Link
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="rounded-[3px] border-ink-2 bg-bone px-4 py-3 text-lg font-bold uppercase tracking-wide shadow-box-sm"
                >
                  {n.label}
                </Link>
              ))}
              {me ? (
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-[3px] border-ink-2 bg-ink px-4 py-3 text-lg font-bold uppercase tracking-wide text-bone shadow-box-sm"
                >
                  <span className="inline-flex items-center gap-2">
                    <Wallet width={18} height={18} strokeWidth={2.5} className="text-gold" /> Account
                  </span>
                  <Price eur={me.balanceEur} className="tabular-nums text-gold" />
                </Link>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-[3px] border-ink-2 bg-flame px-4 py-3 text-lg font-bold uppercase tracking-wide text-bone shadow-box-sm"
                >
                  Sign in
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
