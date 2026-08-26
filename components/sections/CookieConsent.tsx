"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const KEY = "blk_cookie_consent";

export function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setShow(true);
  }, []);

  function decide(value: "accepted" | "declined") {
    localStorage.setItem(KEY, value);
    setShow(false);
  }

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] p-3 md:p-4">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-3 rounded-[6px] border-ink-3 bg-card p-4 shadow-box-lg md:flex-row md:items-center md:gap-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border-ink-2 bg-gold text-ink shadow-box-sm">
          <Cookie width={20} height={20} strokeWidth={2.5} />
        </span>
        <p className="flex-1 text-sm font-medium text-ink-soft">
          We use cookies to keep your cart, currency and session working, and to
          understand how the shop is used. See our{" "}
          <Link href="/legal/cookies" className="font-bold text-ink underline">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => decide("declined")}
            className="rounded-[3px] border-ink-2 bg-bone px-4 py-2.5 text-sm font-bold uppercase tracking-wide shadow-box-sm"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="rounded-[3px] border-ink-3 bg-flame px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-bone shadow-box"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
