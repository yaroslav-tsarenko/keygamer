import type { Metadata } from "next";
import { CartView } from "@/components/sections/CartView";

export const metadata: Metadata = {
  title: "Your cart — Dropkey",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-6 md:py-10">
      <header className="mb-8">
        <span className="inline-block rounded-[3px] bg-ink px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
          The counter
        </span>
        <h1 className="mt-2 text-giant text-ink">Your cart</h1>
      </header>
      <CartView />
    </div>
  );
}
