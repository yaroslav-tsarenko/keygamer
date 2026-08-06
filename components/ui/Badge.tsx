import type { ReactNode } from "react";

const tones = {
  ink: "bg-ink text-bone",
  flame: "bg-flame text-bone",
  gold: "bg-gold text-ink",
  teal: "bg-teal text-bone",
  grape: "bg-grape text-bone",
  paper: "bg-bone text-ink border-ink-2",
} as const;

export function Badge({
  children,
  tone = "ink",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider leading-tight ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
