// The signature element: a hand-applied discount sticker, rotated off-grid,
// with a hard shadow. Rotation is deterministic per slug so it feels placed,
// not random on every render.

function tilt(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 17 + slug.charCodeAt(i)) & 0xff;
  const angles = [-6, -4, 4, 5, -3, 6];
  return angles[h % angles.length];
}

export function PriceSticker({
  pct,
  slug,
  size = "md",
  className = "",
}: {
  pct: number;
  slug: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  if (pct <= 0) return null;
  const dims = {
    sm: "h-11 w-11 text-[10px]",
    md: "h-14 w-14 text-xs",
    lg: "h-20 w-20 text-sm",
  }[size];
  const num = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-3xl",
  }[size];

  return (
    <span
      style={{ rotate: `${tilt(slug)}deg` }}
      className={`grid place-items-center rounded-full bg-gold text-ink border-ink-3 shadow-box-sm ${dims} ${className}`}
      aria-hidden="true"
    >
      <span className="flex flex-col items-center leading-none font-body">
        <span className="font-display -mb-0.5">−{pct}%</span>
        <span className={`sr-only ${num}`}>off</span>
        <span className="text-[8px] font-bold uppercase tracking-widest">off</span>
      </span>
    </span>
  );
}
