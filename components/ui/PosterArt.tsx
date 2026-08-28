import type { Game } from "@/lib/mock-data";

// Locally-generated "box art" — layered shapes + the title, drawn as inline SVG.
// Deterministic from the game's hue pair and slug, so there is no layout shift
// and nothing is hotlinked. A developer replaces this with next/image covers.

function seeded(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) & 0xffff;
  return () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    return h / 0x7fffffff;
  };
}

export function PosterArt({
  game,
  className,
  priority: _priority,
}: {
  game: Game;
  className?: string;
  priority?: boolean;
}) {
  const [base, accent] = game.hue;
  const rnd = seeded(game.slug);
  const variant = Math.floor(rnd() * 3);
  const words = game.title.toUpperCase().split(" ");

  // Real cover art: the image fills the whole card edge-to-edge (object-cover).
  // Built as a div so it fills whatever aspect the parent uses.
  if (game.image) {
    return (
      <div
        className={`relative overflow-hidden ${className ?? ""}`}
        style={{ backgroundColor: base }}
        role="img"
        aria-label={`${game.title} cover art`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={game.image}
          alt={`${game.title} cover art`}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 300 400"
      className={className}
      role="img"
      aria-label={`${game.title} cover art`}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="300" height="400" fill={base} />

      {/* deterministic geometry for titles without real cover art */}
      {variant === 0 && (
        <>
          <circle cx="150" cy="150" r="120" fill={accent} opacity="0.9" />
          <circle cx="150" cy="150" r="70" fill={base} opacity="0.55" />
        </>
      )}
      {variant === 1 && (
        <>
          <polygon points="0,400 150,120 300,400" fill={accent} opacity="0.9" />
          <polygon points="60,400 150,220 240,400" fill={base} opacity="0.5" />
        </>
      )}
      {variant === 2 && (
        <>
          <rect x="-40" y="70" width="260" height="260" fill={accent} opacity="0.9" transform="rotate(18 150 200)" />
          <rect x="120" y="10" width="220" height="220" fill={base} opacity="0.5" transform="rotate(18 150 120)" />
        </>
      )}

      {/* stripes */}
      <g opacity="0.16" fill="#191207">
        <rect x="0" y="286" width="300" height="6" />
        <rect x="0" y="300" width="300" height="3" />
      </g>

      {/* top platform tab */}
      <rect x="0" y="0" width="300" height="30" fill="#191207" />
      <text x="14" y="21" fill="#fbf4e4" fontFamily="Anton, sans-serif" fontSize="15" letterSpacing="2">
        {game.platform.toUpperCase()}
      </text>
      <text x="286" y="21" fill="#fbf4e4" fontFamily="Anton, sans-serif" fontSize="15" textAnchor="end" letterSpacing="1">
        {game.region.toUpperCase()}
      </text>

      {/* title plate */}
      <rect x="0" y="300" width="300" height="100" fill="#191207" />
      <text
        x="16"
        y={words.length > 1 ? 344 : 360}
        fill="#fbf4e4"
        fontFamily="Anton, sans-serif"
        fontSize={words.length > 2 ? 30 : 38}
        letterSpacing="-0.5"
      >
        {words.slice(0, 2).join(" ")}
      </text>
      {words.length > 2 && (
        <text x="16" y="382" fill={game.hue[1]} fontFamily="Anton, sans-serif" fontSize="30" letterSpacing="-0.5">
          {words.slice(2).join(" ")}
        </text>
      )}
    </svg>
  );
}
