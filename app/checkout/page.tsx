import type { Metadata } from "next";
import { CheckoutForm } from "@/components/sections/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout — Dropkey",
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-6 md:py-10">
      <header className="mb-8">
        <span className="inline-block rounded-[3px] bg-flame px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.2em] text-bone">
          Almost yours
        </span>
        <h1 className="mt-2 text-giant text-ink">Checkout</h1>
      </header>
      <CheckoutForm />
    </div>
  );
}
