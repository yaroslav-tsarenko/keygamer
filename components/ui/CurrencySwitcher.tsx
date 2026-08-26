"use client";

import { CURRENCY_ORDER, CURRENCIES } from "@/lib/site-config";
import { useCurrency } from "@/components/ui/CurrencyProvider";

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className="hidden shrink-0 items-center gap-1 rounded-[4px] border-ink-2 bg-bone px-2 py-1.5 shadow-box-sm sm:flex">
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as typeof currency)}
        aria-label="Select currency"
        className="cursor-pointer bg-transparent text-sm font-bold uppercase tracking-wide outline-none"
      >
        {CURRENCY_ORDER.map((code) => (
          <option key={code} value={code}>
            {CURRENCIES[code].symbol} {code}
          </option>
        ))}
      </select>
    </label>
  );
}
