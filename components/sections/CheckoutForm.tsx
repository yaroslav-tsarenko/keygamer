"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Wallet, Landmark, Lock, Loader2, AlertCircle, Mail } from "lucide-react";
import { MOCK_CART, getGame, money } from "@/lib/mock-data";
import { PosterArt } from "@/components/ui/PosterArt";

const METHODS = [
  { id: "card", label: "Card", hint: "Visa, Mastercard, Amex", icon: CreditCard },
  { id: "paypal", label: "PayPal", hint: "Pay with your balance", icon: Wallet },
  { id: "bank", label: "Bank transfer", hint: "SEPA / instant", icon: Landmark },
] as const;

export function CheckoutForm() {
  const [method, setMethod] = useState<string>("card");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  // demo-only: show the error treatment when the field is touched and empty
  const emailError = touched && email.trim() === "";

  const items = MOCK_CART.map((l) => ({ line: l, game: getGame(l.slug)! }));
  const subtotal = items.reduce((s, x) => s + x.game.price * x.line.qty, 0);
  const total = subtotal;

  const placeOrder = () => {
    setTouched(true);
    if (email.trim() === "") return;
    // no real submission — just demonstrate the loading state
    setLoading(true);
    setTimeout(() => setLoading(false), 2200);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
      {/* form */}
      <div className="flex flex-col gap-8">
        {/* email */}
        <section>
          <h2 className="text-2xl text-ink">1 · Where do we send the keys?</h2>
          <div className="mt-4 max-w-md">
            <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
              Email address
            </label>
            <div
              className={`flex items-center gap-2 rounded-[4px] border-2 bg-bone px-3 shadow-box-sm ${
                emailError ? "border-flame" : "border-ink"
              }`}
            >
              <Mail width={17} height={17} className={emailError ? "text-flame" : "text-ink-soft"} />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setTouched(true)}
                aria-invalid={emailError}
                aria-describedby={emailError ? "email-error" : undefined}
                placeholder="you@example.com"
                className="w-full bg-transparent py-2.5 text-sm font-medium outline-none placeholder:text-ink-soft/60"
              />
            </div>
            {emailError && (
              <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-flame-deep">
                <AlertCircle width={14} height={14} strokeWidth={2.5} />
                Enter an email so we can deliver your keys.
              </p>
            )}
          </div>
        </section>

        {/* payment */}
        <section>
          <h2 className="text-2xl text-ink">2 · How are you paying?</h2>
          <div
            role="radiogroup"
            aria-label="Payment method"
            className="mt-4 grid gap-3 sm:grid-cols-3"
          >
            {METHODS.map((m) => {
              const active = method === m.id;
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setMethod(m.id)}
                  className={`flex flex-col items-start gap-2 rounded-[5px] border-ink-3 p-4 text-left shadow-box-sm transition-transform hover:-translate-y-0.5 ${
                    active ? "bg-ink text-bone" : "bg-bone text-ink"
                  }`}
                >
                  <Icon width={22} height={22} strokeWidth={2.5} />
                  <span className="text-base font-black uppercase tracking-wide">{m.label}</span>
                  <span className={`text-xs ${active ? "text-bone/70" : "text-ink-soft"}`}>{m.hint}</span>
                </button>
              );
            })}
          </div>

          {/* card fields — inert demo inputs */}
          {method === "card" && (
            <div className="mt-4 grid max-w-lg gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">Card number</label>
                <input inputMode="numeric" placeholder="4242 4242 4242 4242" className="w-full rounded-[4px] border-ink-2 bg-bone px-3 py-2.5 text-sm shadow-box-sm outline-none" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">Expiry</label>
                <input placeholder="12 / 28" className="w-full rounded-[4px] border-ink-2 bg-bone px-3 py-2.5 text-sm shadow-box-sm outline-none" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">CVC</label>
                <input inputMode="numeric" placeholder="123" className="w-full rounded-[4px] border-ink-2 bg-bone px-3 py-2.5 text-sm shadow-box-sm outline-none" />
              </div>
            </div>
          )}
        </section>
      </div>

      {/* summary sidebar */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[6px] border-ink-3 bg-card p-5 shadow-box-lg">
          <h2 className="text-2xl text-ink">Your order</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {items.map(({ line, game }) => (
              <li key={game.slug} className="flex items-center gap-3">
                <div className="w-11 shrink-0 overflow-hidden rounded-[3px] border-ink-2 bg-ink">
                  <div className="aspect-[3/4]">
                    <PosterArt game={game} className="h-full w-full" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink">{game.title}</p>
                  <p className="text-xs font-semibold text-ink-soft">
                    {game.platform} · Qty {line.qty}
                  </p>
                </div>
                <span className="font-body text-sm font-black tabular-nums">
                  {money(game.price * line.qty)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 flex flex-col gap-2 border-t-2 border-ink/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">Subtotal</dt>
              <dd className="font-bold tabular-nums">{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">Delivery</dt>
              <dd className="font-bold text-teal">Instant · free</dd>
            </div>
          </dl>
          <div className="mt-4 flex items-baseline justify-between border-t-2 border-ink pt-4">
            <span className="text-xl text-ink">Total</span>
            <span className="font-display text-4xl text-ink">{money(total)}</span>
          </div>

          <button
            type="button"
            onClick={placeOrder}
            disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-[3px] border-ink-3 bg-flame px-6 py-3.5 text-base font-bold uppercase tracking-wide text-bone shadow-box transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-wait disabled:opacity-80"
          >
            {loading ? (
              <>
                <Loader2 width={18} height={18} strokeWidth={2.5} className="animate-spin" />
                Placing order…
              </>
            ) : (
              <>
                <Lock width={16} height={16} strokeWidth={2.5} />
                Place order · {money(total)}
              </>
            )}
          </button>

          {/* disabled-state example: express checkout not available for this order */}
          <button
            type="button"
            disabled
            className="mt-3 w-full rounded-[3px] border-2 border-ink/30 bg-bone/60 px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink/40"
            title="Express checkout is unavailable in this demo"
          >
            Express checkout unavailable
          </button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink-soft">
            <Lock width={13} height={13} /> Demo checkout — no real charge is made.
          </p>
          <Link
            href="/cart"
            className="mt-3 block text-center text-sm font-bold uppercase tracking-wide text-ink underline-offset-4 hover:underline"
          >
            ← Back to cart
          </Link>
        </div>
      </div>
    </div>
  );
}
