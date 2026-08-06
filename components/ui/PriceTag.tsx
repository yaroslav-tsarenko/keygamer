import { money } from "@/lib/mock-data";

export function PriceTag({
  price,
  wasPrice,
  size = "md",
}: {
  price: number;
  wasPrice?: number | null;
  size?: "sm" | "md" | "lg";
}) {
  const now = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl md:text-5xl",
  }[size];
  const was = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
  }[size];

  return (
    <div className="flex items-baseline gap-2 font-body">
      <span className={`font-black tabular-nums text-ink ${now}`}>{money(price)}</span>
      {wasPrice && wasPrice > price && (
        <span className={`font-bold tabular-nums text-ink-soft line-through decoration-flame decoration-2 ${was}`}>
          {money(wasPrice)}
        </span>
      )}
    </div>
  );
}
