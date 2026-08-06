import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "flame" | "ink" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-bold uppercase tracking-wide border-ink-2 rounded-[3px] transition-transform duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:pointer-events-none select-none";

const variants: Record<Variant, string> = {
  flame: "bg-flame text-bone shadow-box hover:-translate-y-[1px]",
  ink: "bg-ink text-bone shadow-box-flame hover:-translate-y-[1px]",
  gold: "bg-gold text-ink shadow-box hover:-translate-y-[1px]",
  ghost: "bg-transparent text-ink shadow-none hover:bg-ink hover:text-bone",
};

const sizes: Record<Size, string> = {
  sm: "text-xs px-3 py-1.5",
  md: "text-sm px-5 py-2.5",
  lg: "text-base px-7 py-3.5",
};

function cx(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

export function Button({
  variant = "flame",
  size = "md",
  className,
  children,
  ...rest
}: CommonProps & ComponentProps<"button">) {
  return (
    <button className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "flame",
  size = "md",
  className,
  children,
  href,
  ...rest
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  );
}
