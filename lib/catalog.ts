import "server-only";
import { type Game, type Platform, type Genre, type Region, type ProductKind } from "@/lib/mock-data";
import { listProducts, getProduct, isKinguinConfigured, type KinguinProduct } from "@/lib/kinguin";

// Retail markup applied on top of Kinguin's cheapest offer (their price is our
// cost). 1.30 = +30%. Change here and every quoted price on the site shifts.
const MARKUP = 1.3;

// Kinguin occasionally returns junk offers (mispriced collector listings, bad
// data) that surface as €1,000+ keys. Anything whose retail price lands above
// this ceiling is treated as noise and dropped from the storefront.
const MAX_RETAIL_EUR = 150;

// Server-side catalog. Pulls live products from Kinguin when configured and
// maps them onto our `Game` shape so the existing UI renders unchanged. Falls
// back to the local curated catalog whenever the API is unavailable, so the
// storefront always has stock to show.

const PLATFORMS: Platform[] = ["Steam", "Epic", "Xbox", "PlayStation", "Nintendo", "GOG"];
const HUES: [string, string][] = [
  ["#b8300f", "#ffb800"],
  ["#5b2a86", "#d1417a"],
  ["#0e8c7f", "#182747"],
  ["#2a6df4", "#ffb800"],
  ["#182747", "#0e8c7f"],
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function mapPlatform(raw: string): Platform {
  const found = PLATFORMS.find((p) => raw.toLowerCase().includes(p.toLowerCase()));
  return found ?? "Steam";
}

function mapRegion(raw: string): Region {
  const r = raw.toLowerCase();
  if (r.includes("cis") || r.includes("ru")) return "CIS";
  if (r.includes("eu")) return "EU";
  if (r.includes("us") || r.includes("na")) return "NA";
  if (r.includes("uk")) return "UK";
  return "Global";
}

// Kinguin's free-form genre strings ("First-Person Shooter", "Survival Horror",
// "Simulation"…) rarely match our fixed facet names verbatim, which left the
// Genre filter half-empty. Normalise each raw genre onto our enum so the facets
// actually populate.
function mapGenre(raw: string[]): Genre {
  for (const g of raw) {
    const s = g.toLowerCase();
    if (s.includes("shoot") || s.includes("fps")) return "Shooter";
    if (s.includes("horror")) return "Horror";
    if (s.includes("sport")) return "Sports";
    if (s.includes("sim")) return "Sim";
    if (s.includes("rpg") || s.includes("role")) return "RPG";
    if (s.includes("strateg")) return "Strategy";
    if (s.includes("racing") || s.includes("driv")) return "Racing";
    if (s.includes("indie") || s.includes("casual")) return "Indie";
    if (s.includes("action")) return "Action";
  }
  return "Action";
}

function mapKind(name: string): ProductKind {
  const n = name.toLowerCase();
  if (n.includes("gift card") || n.includes("gift code") || n.includes("wallet") || n.includes("psn") && n.includes("card"))
    return "Gift card";
  if (n.includes("pre-order") || n.includes("pre order") || n.includes("preorder"))
    return "Pre-order";
  if (n.includes(" dlc") || n.includes("season pass") || n.includes("expansion") || n.includes("add-on"))
    return "DLC";
  return "Game";
}

// Cost → retail: apply the markup, then round to a tidy .x9 style price point.
function retail(costEur: number): number {
  const marked = costEur * MARKUP;
  return Math.round(marked * 100) / 100;
}

function toGame(p: KinguinProduct): Game {
  const h = hash(p.id);
  return {
    slug: p.slug,
    title: p.name,
    platform: mapPlatform(p.platform),
    region: mapRegion(p.region),
    genre: mapGenre(p.genres),
    kind: mapKind(p.name),
    price: retail(p.priceEur),
    wasPrice: null,
    rating: 0,
    reviews: 0,
    releaseYear: p.releaseDate ? new Date(p.releaseDate).getFullYear() : new Date().getFullYear(),
    hue: HUES[h % HUES.length],
    tagline: p.description.replace(/<[^>]+>/g, "").slice(0, 120) || "Digital game key — instant delivery.",
    image: p.coverImage ?? p.screenshots[0] ?? null,
  };
}

// Live-only catalog: only real Kinguin products are shown. No mock fallback.
// `platform`/`q` are pushed down to Kinguin so filtered pages (e.g. a platform
// tile) come back populated instead of empty.
export interface CatalogQuery {
  limit?: number;
  platform?: string;
  q?: string;
}

// Our canonical platform names differ from the exact strings Kinguin filters on
// (e.g. "Xbox" → "Xbox One", "GOG" → "GOG.com"), so translate before querying.
const KINGUIN_PLATFORM: Record<string, string> = {
  Steam: "Steam",
  Epic: "Epic Games",
  Xbox: "Xbox One",
  PlayStation: "PlayStation",
  Nintendo: "Nintendo",
  GOG: "GOG.com",
};

export async function getCatalog(
  opts: CatalogQuery | number = {},
): Promise<{ games: Game[]; live: boolean }> {
  const { limit = 48, platform, q } = typeof opts === "number" ? { limit: opts } : opts;
  if (!isKinguinConfigured()) return { games: [], live: false };
  try {
    const kinguinPlatform = platform ? (KINGUIN_PLATFORM[platform] ?? platform) : undefined;
    const page = await listProducts({ limit, platform: kinguinPlatform, name: q });
    const games = page.items
      .filter((i) => i.priceEur > 0 && i.qty > 0)
      .map(toGame)
      .filter((g) => g.price <= MAX_RETAIL_EUR);
    return { games, live: true };
  } catch (e) {
    console.error("Kinguin catalog fetch failed:", e);
    return { games: [], live: false };
  }
}

// Slugs are `slugify(name, kinguinId)`, so the trailing segment is the id we
// fetch by. Live products only.
export async function getCatalogGame(slug: string): Promise<Game | null> {
  if (!isKinguinConfigured()) return null;
  const id = slug.split("-").pop();
  if (!id) return null;
  try {
    const product = await getProduct(id);
    if (!product || product.priceEur <= 0) return null;
    const game = toGame(product);
    return game.price <= MAX_RETAIL_EUR ? game : null;
  } catch (e) {
    console.error("Kinguin product fetch failed:", e);
    return null;
  }
}

// Home-page data built entirely from live Kinguin products.
export interface HomeData {
  featured: Game | null;
  underTen: Game[];
  onSteam: Game[];
  fresh: Game[];
  ticker: string[];
}

export async function getHomeData(): Promise<HomeData> {
  const { games } = await getCatalog(60);
  const withImg = games.filter((g) => g.image);
  const pool = withImg.length >= 12 ? withImg : games;
  if (pool.length === 0) {
    return { featured: null, underTen: [], onSteam: [], fresh: [], ticker: [] };
  }
  // Headline "deal of the week": the priciest title that still sits in a
  // believable AAA band (≤ €70) so the hero never leads with a €600 outlier.
  // Prefer one with real cover art; fall back to the priciest in the pool.
  const HERO_MAX_EUR = 70;
  const byPrice = [...pool].sort((a, b) => b.price - a.price);
  const featured =
    byPrice.find((g) => g.price <= HERO_MAX_EUR && g.image) ??
    byPrice.find((g) => g.price <= HERO_MAX_EUR) ??
    byPrice[0];
  const rest = pool.filter((g) => g.slug !== featured.slug);

  const cheapest = [...rest].sort((a, b) => a.price - b.price);
  const underTen = (rest.filter((g) => g.price < 10).length >= 6
    ? rest.filter((g) => g.price < 10)
    : cheapest
  ).slice(0, 12);
  const onSteam = rest.filter((g) => g.platform === "Steam").slice(0, 12);
  const fresh = [...rest].sort((a, b) => b.releaseYear - a.releaseYear).slice(0, 12);

  const ticker = pool.slice(0, 8).map((g) => {
    const name = g.title.replace(/\s+(CD Key|Key|Steam|Ubisoft Connect|PC).*$/i, "").slice(0, 36);
    return `${name} €${g.price.toFixed(2)}`;
  });

  return { featured, underTen, onSteam, fresh, ticker };
}
