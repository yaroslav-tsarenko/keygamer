# Dropkey — game keys store (UI only)

A digital game-key storefront, front end only. Every page is static and driven
by mock data — no backend, auth, payments or data fetching. This is a design
deliverable meant to be wired up later.

**Design language:** a physical game shop rendered at full volume — a wall of
boxed titles, hand-applied price stickers, shelf-edge signage. Saturated warm
palette (not neon-on-black), oversized condensed display type, hard offset
shadows instead of glass/blur. The signature element is the **rotated discount
sticker** slapped off-grid onto every box, paired with a **live-deal marquee**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all routes prerender static)
```

Stack: Next.js 16 (App Router, TypeScript), Tailwind CSS v4, `framer-motion`,
`lucide-react`. Fonts: Anton (display) + Archivo (body) via `next/font`.

## Routes

| Route              | File                          | What it is |
|--------------------|-------------------------------|------------|
| `/`                | `app/page.tsx`                | Home — marquee, hero, deal rails, platform row, delivery steps, reviews |
| `/catalog`         | `app/catalog/page.tsx`        | Filter rail (bottom sheet on mobile), sort, dense grid, load-more |
| `/product/[slug]`  | `app/product/[slug]/page.tsx` | Poster art, buy box, description/activation/spec tabs, related rail |
| `/cart`            | `app/cart/page.tsx`           | Line items, qty steppers, promo field, sticky summary, empty state |
| `/checkout`        | `app/checkout/page.tsx`       | Email, payment selector, summary — with error/loading/disabled states |
| `/auth`            | `app/auth/page.tsx`           | Combined sign in / create account |
| `/faq`             | `app/faq/page.tsx`            | Searchable accordion + contact card |
| `*` (not found)    | `app/not-found.tsx`           | 404 in the store's voice |

Shared `Header` (mobile drawer, search, cart badge) and `Footer` live in
`components/sections/` and wrap every page via `app/layout.tsx`.

## Where the data lives

**All mock data is in [`lib/mock-data.ts`](lib/mock-data.ts).** One file: the
game catalog, ticker strings, reviews, FAQ, delivery/activation steps, system
requirements, and the demo cart. Types (`Game`, `Platform`, `Region`, …) and
helpers (`money`, `discountPct`, `getGame`, `relatedTo`) are exported from there.

## Design tokens

Defined once in [`app/globals.css`](app/globals.css) under `@theme`:

- **Colours:** `ink`, `paper`, `card`, `bone`, `flame`, `gold`, `teal`, `grape`
- **Type:** `--font-display` (Anton), `--font-body` (Archivo); fluid scale
  `text-mega` / `text-giant` / `text-shelf`
- **Surface language:** `.shadow-box*` (hard offset shadows), `.border-ink-*`

Every value in the components derives from these. Change a token, the whole shop
shifts.

## Component map

- `components/ui/` — reusable primitives: `ProductCard`, `PosterArt`,
  `PriceTag`, `PriceSticker`, `Button`, `Badge`, `StarRating`, `QtyStepper`,
  `Rail`, `Reveal`, `SectionHeading`.
- `components/sections/` — page composition: `Header`, `Footer`, `Marquee`,
  `Hero`, `DealRail`, `PlatformRow`, `DeliverySteps`, `Reviews`, `FilterRail`,
  `CatalogGrid`, `ProductTabs`, `ProductBuyBox`, `CartView`, `CheckoutForm`,
  `AuthCard`, `FaqAccordion`.

## Cover art

There are no image files. `components/ui/PosterArt.tsx` draws each cover as an
inline SVG (deterministic layout + palette from the game's `hue` pair and
`slug`), so the aspect ratio is reserved and nothing is hotlinked. Real cover
images replace this one component.

## Making it real — what a developer swaps

- **Catalog / product data:** replace `lib/mock-data.ts` with real fetching
  (server components, a DB or a commerce API). Types are the contract to keep.
- **Cover images:** swap `PosterArt` for `next/image` covers at the same `3/4`
  ratio (keep the ratio to avoid layout shift).
- **Cart & checkout:** `CartView` / `CheckoutForm` hold local state only. Wire
  cart state to a store/session; connect checkout to a payment provider. The
  error, loading and disabled states are already in the markup.
- **Auth:** `AuthCard` is inert. Connect the form and the "Continue with…"
  buttons to a real auth provider.
- **Filters & sort:** `FilterRail` and the sort control in `CatalogGrid` are
  visual only. Wire their state to query params and narrow the grid.
- **Search:** the header and FAQ search inputs are visual (FAQ search filters
  the static list client-side); point them at a real index.

## Notes on quality

- Mobile-first, verified at 375 / 390 / 768 / 1024 / 1280. No horizontal scroll.
- Motion respects `prefers-reduced-motion` (still marquee, instant end states).
- Keyboard focus is visible everywhere; rails are arrow-key navigable.
- Semantic HTML, alt text on artwork, real `<button>`/`<a>` elements.

Titles, prices and regions are invented — no real trademarks.
