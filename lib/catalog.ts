import "server-only";
import { type Game, type Platform, type Genre, type Region } from "@/lib/mock-data";
import { listProducts, getProduct, isKinguinConfigured, type KinguinProduct } from "@/lib/kinguin";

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
  if (r.includes("eu")) return "EU";
  if (r.includes("us") || r.includes("na")) return "NA";
  if (r.includes("uk")) return "UK";
  return "Global";
}

function toGame(p: KinguinProduct): Game {
  const h = hash(p.id);
  return {
    slug: p.slug,
    title: p.name,
    platform: mapPlatform(p.platform),
    region: mapRegion(p.region),
    genre: (p.genres[0] as Genre) ?? "Action",
    kind: "Game",
    price: p.priceEur,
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
export async function getCatalog(limit = 48): Promise<{ games: Game[]; live: boolean }> {
  if (!isKinguinConfigured()) return { games: [], live: false };
  try {
    const page = await listProducts({ limit });
    const games = page.items.filter((i) => i.priceEur > 0 && i.qty > 0).map(toGame);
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
    return product && product.priceEur > 0 ? toGame(product) : null;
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
  // Headline: the priciest in-stock title reads as a marquee "deal of the week".
  const byPrice = [...pool].sort((a, b) => b.price - a.price);
  const featured = byPrice[0];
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
