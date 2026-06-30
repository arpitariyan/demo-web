
# AXON. — Premium Multi-Vendor E-commerce Demo

A polished, frontend-only marketplace demo built on the chosen "Bento tech-market" direction. No backend, no auth, no payments — just realistic mock data, local React state, and presentation-grade UI across every screen.

## Design system (locked from prototype)

- **Palette**: bg `#fafafa`, fg `#09090b`, primary `#2563eb` (electric blue), accent `#f59e0b` (amber), border `#e4e4e7`, neutrals via zinc scale. Dark mode mirrors with deep zinc surfaces.
- **Typography**: Inter (400/500/600/700) for UI + headings, JetBrains Mono for prices/badges/meta. Installed via `@fontsource` packages.
- **Radius**: `rounded-xl`/`rounded-2xl` cards, pill buttons.
- **Motion**: subtle Framer Motion entrance fades, hover lifts on cards, smooth carousel, ticking countdowns. Restrained.
- **Layout language**: bento grids on hero/landing tiles, dense product grids elsewhere, mono labels for "system" meta (e.g. `Updated 5m ago`).

## Routes

All under TanStack Router (`src/routes/`):

- `/` — Home (announcement, sticky nav with mega menu, bento hero, featured categories, trending, flash sale w/ countdown, today's deals, brands, new arrivals, top-rated, recommended, recently viewed, reviews, newsletter, app promo, footer)
- `/categories` and `/category/$slug` — listing with sidebar filters, sort, grid/list toggle, pagination
- `/product/$slug` — gallery + thumbnails, zoom-on-hover, title/brand/rating, price, offers, highlights, specs, reviews, Q&A, seller, delivery, return/warranty, frequently-bought-together, sticky add-to-cart / buy-now bar
- `/search` — search results with filters
- `/wishlist`, `/cart`, `/checkout`, `/order-success`, `/order-tracking/$id`
- `/offers`, `/deals`, `/flash-sale`
- `/brands`, `/brand/$slug`
- `/account` layout → `/account/profile`, `/orders`, `/addresses`, `/notifications`, `/coupons`, `/rewards`, `/recently-viewed`, `/settings`
- `/help`, `/faq`, `/contact`, `/about`, `/privacy`, `/terms`
- 404 via root `notFoundComponent`

Each route ships its own SEO `head()` (title, description, og:title/description; og:image only on leaf pages with hero imagery).

## Component library (`src/components/`)

- **Layout**: `SiteHeader` (announcement bar, sticky nav, mega menu, search, location, wishlist/cart counts), `SiteFooter`, `AccountSidebar`, `MobileDrawer`.
- **Commerce**: `ProductCard`, `ProductCardList`, `CategoryTile`, `BrandTile`, `BentoTile`, `PriceBlock`, `RatingStars`, `ReviewCard`, `OfferChip`, `CountdownTimer`, `QuantityStepper`, `ColorSwatch`, `SizePicker`, `StickyBuyBar`, `Gallery` (main image + thumbs + hover zoom), `Breadcrumbs`, `FilterSidebar`, `SortDropdown`, `EmptyState`.
- **Primitives**: shadcn already provided — extended with consistent variants matching tokens.

## Mock data (`src/data/`)

Realistic static JSON in TS modules:
- `products.ts` (60+ items across categories: computing, audio, wearables, cameras, storage, peripherals, smart home, fashion, beauty)
- `categories.ts`, `brands.ts`, `banners.ts`, `reviews.ts`, `offers.ts`, `orders.ts`, `addresses.ts`, `notifications.ts`, `faqs.ts`
- High-quality product imagery generated via `generate_image` and stored in `src/assets/` (8–12 hero/category/product shots — enough to cover key cards; the rest reuse from the pool).

## State (local only)

- `CartContext`, `WishlistContext`, `RecentlyViewedContext`, `CompareContext` — backed by React state + `localStorage` persistence.
- `ThemeProvider` (light/dark toggle).
- No data fetching; TanStack Query optional and unused initially.

## Build order

1. Tokens + fonts: update `src/styles.css` with the Bento palette/tokens and `@theme inline` mappings; `bun add @fontsource-variable/inter @fontsource-variable/jetbrains-mono`; import in `src/start.ts` (or root); register `--font-sans`/`--font-mono`.
2. Mock data + image assets (generate hero, category, and product images in parallel).
3. Shared layout: `SiteHeader`, `SiteFooter`, `__root.tsx` wiring providers (Theme, Cart, Wishlist, RecentlyViewed) + `<Outlet />`.
4. Reusable commerce components (ProductCard, BentoTile, Gallery, etc.).
5. Home page (`/`) — full bento hero + every required section.
6. PDP (`/product/$slug`) with sticky buy bar.
7. Listing + category + search + filters.
8. Cart → Checkout (UI only) → Order success → Tracking.
9. Wishlist, Compare, Offers/Deals/Flash sale, Brands, Brand detail.
10. Account area + dashboard subpages.
11. Static content pages (Help, FAQ, Contact, About, Privacy, Terms) + 404.
12. Responsive polish pass, hover/skeleton states, empty states, dark mode QA.

## Technical notes

- Stack stays on the existing TanStack Start template (React 19 + Vite + TS + Tailwind v4 + shadcn). Adding: `framer-motion`, `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`. (Already present: lucide-react, react-hook-form, zod, recharts, sonner.)
- All product/category links use `<Link to params={…}>` (no `<a href>` interpolation).
- Every route declares unique `head()` metadata; og:image only on leaf pages.
- Lazy-load heavy route components where helpful; image `loading="lazy"`.
- Fully responsive (mobile drawer nav, collapsible mega menu, sticky buy bar adapts to small screens).
- Accessibility: semantic landmarks, alt text, focus rings, aria-labels on icon buttons, keyboard-navigable menus.

## Out of scope (explicit)

No backend, no Lovable Cloud / Supabase, no auth, no payment gateways, no real APIs. All "logins", "place order", "pay" buttons resolve to UI-only success screens.

## Deliverable

A presentation-ready, fully clickable multi-vendor marketplace the client can navigate end-to-end across desktop, tablet, and mobile.
