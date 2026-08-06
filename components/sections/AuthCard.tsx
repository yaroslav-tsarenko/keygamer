"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

type Mode = "signin" | "create";

export function AuthCard() {
  const [mode, setMode] = useState<Mode>("signin");
  const creating = mode === "create";

  return (
    <div className="rounded-[6px] border-ink-3 bg-card p-6 shadow-box-lg md:p-8">
      {/* segmented toggle */}
      <div className="grid grid-cols-2 gap-1.5 rounded-[4px] border-ink-2 bg-bone p-1.5 shadow-box-sm">
        {(["signin", "create"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`rounded-[3px] py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
              mode === m ? "bg-ink text-bone" : "text-ink hover:bg-ink/5"
            }`}
          >
            {m === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <h1 className="mt-6 text-shelf text-ink">
        {creating ? "Join Dropkey" : "Welcome back"}
      </h1>
      <p className="mt-1 text-sm font-semibold text-ink-soft">
        {creating
          ? "One account, every key you buy, all in one library."
          : "Sign in to reach your keys and order history."}
      </p>

      <form className="mt-6 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        {creating && (
          <Field id="name" label="Display name" icon={User} type="text" placeholder="Player one" autoComplete="nickname" />
        )}
        <Field id="email" label="Email" icon={Mail} type="email" placeholder="you@example.com" autoComplete="email" />
        <div>
          <Field
            id="password"
            label="Password"
            icon={Lock}
            type="password"
            placeholder="••••••••"
            autoComplete={creating ? "new-password" : "current-password"}
          />
          {!creating && (
            <div className="mt-1.5 text-right">
              <button type="button" className="text-xs font-bold uppercase tracking-wide text-flame-deep underline-offset-2 hover:underline">
                Forgot password?
              </button>
            </div>
          )}
        </div>

        {creating && (
          <label className="flex items-start gap-2.5 text-xs font-medium text-ink-soft">
            <input type="checkbox" className="mt-0.5 h-4 w-4 accent-flame" />
            I agree to the terms and to getting a heads-up when a game on my
            wishlist drops in price.
          </label>
        )}

        <button
          type="submit"
          className="mt-1 flex items-center justify-center gap-2 rounded-[3px] border-ink-3 bg-flame px-6 py-3.5 text-base font-bold uppercase tracking-wide text-bone shadow-box transition-transform hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          {creating ? "Create account" : "Sign in"}
          <ArrowRight width={18} height={18} strokeWidth={3} />
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-ink-soft">
        <span className="h-0.5 flex-1 bg-ink/15" /> or <span className="h-0.5 flex-1 bg-ink/15" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {["Continue with Steam", "Continue with Google"].map((l) => (
          <button
            key={l}
            type="button"
            className="rounded-[3px] border-ink-2 bg-bone px-4 py-3 text-sm font-bold uppercase tracking-wide shadow-box-sm transition-transform hover:-translate-y-0.5"
          >
            {l}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm font-medium text-ink-soft">
        {creating ? "Already have an account? " : "New to Dropkey? "}
        <button
          type="button"
          onClick={() => setMode(creating ? "signin" : "create")}
          className="font-bold text-ink underline underline-offset-2"
        >
          {creating ? "Sign in" : "Create one"}
        </button>
      </p>

      <p className="mt-4 text-center text-xs text-ink-soft/70">
        Demo form — no account is created and nothing is submitted.{" "}
        <Link href="/" className="underline">Back home</Link>
      </p>
    </div>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  ...rest
}: {
  id: string;
  label: string;
  icon: typeof Mail;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-ink-soft">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-[4px] border-ink-2 bg-bone px-3 shadow-box-sm">
        <Icon width={17} height={17} className="text-ink-soft" />
        <input
          id={id}
          className="w-full bg-transparent py-2.5 text-sm font-medium outline-none placeholder:text-ink-soft/60"
          {...rest}
        />
      </div>
    </div>
  );
}
