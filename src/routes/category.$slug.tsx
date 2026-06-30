import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronRight, Filter, LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { categoryBySlug, productsByCategory } from "@/data/catalog";
import type { Category, Product } from "@/data/types";
import { productGradient, productPrimaryImage } from "@/lib/product-image";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 12;

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }): { category: Category; items: Product[] } => {
    const category = categoryBySlug(params.slug);
    if (!category) throw notFound();
    return { category, items: productsByCategory(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.category.name} — AXON` },
          { name: "description", content: loaderData.category.description },
          { property: "og:title", content: `${loaderData.category.name} — AXON` },
          { property: "og:description", content: loaderData.category.description },
        ]
      : [],
  }),
  component: CategoryPage,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData() as { category: Category; items: Product[] };
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const priceMax = useMemo(() => Math.max(3000, ...items.map((i) => i.price)), [items]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, priceMax]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const sub = items.filter(
      (p) =>
        p.price >= priceRange[0] &&
        p.price <= priceRange[1] &&
        (selectedBrands.length === 0 || selectedBrands.includes(p.brand)) &&
        p.rating >= minRating,
    );
    const sorted = [...sub];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [items, sort, priceRange, selectedBrands, minRating]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const toggleBrand = (b: string) => {
    setPage(1);
    setSelectedBrands((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  return (
    <div className="animate-entrance">
      {/* Hero */}
      <div
        className="relative h-56 md:h-72 flex items-end px-4 md:px-6"
        style={{ background: productGradient(category.hue) }}
      >
        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
        <div className="mx-auto max-w-7xl w-full pb-8 relative">
          <nav className="flex items-center gap-1 text-[11px] font-mono-tight uppercase tracking-widest text-foreground/70 mb-3">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="size-3" />
            <Link to="/categories" className="hover:text-foreground">Catalog</Link>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{category.name}</h1>
          <p className="text-sm text-foreground/70 mt-2 max-w-xl">{category.description}</p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 md:px-6 py-8 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
        {/* Filters sidebar */}
        <aside className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest font-mono-tight mb-3 flex items-center gap-2">
              <SlidersHorizontal className="size-3.5" /> Price range
            </p>
            <div className="grid grid-cols-2 gap-2 mb-3">
              <input
                type="number"
                value={priceRange[0]}
                min={0}
                max={priceRange[1]}
                onChange={(e) => { setPriceRange([Math.max(0, Number(e.target.value)), priceRange[1]]); setPage(1); }}
                className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm font-mono-tight"
              />
              <input
                type="number"
                value={priceRange[1]}
                min={priceRange[0]}
                max={priceMax}
                onChange={(e) => { setPriceRange([priceRange[0], Math.min(priceMax, Number(e.target.value))]); setPage(1); }}
                className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm font-mono-tight"
              />
            </div>
            <input
              type="range"
              min={0}
              max={priceMax}
              step={50}
              value={priceRange[1]}
              onChange={(e) => { setPriceRange([priceRange[0], Number(e.target.value)]); setPage(1); }}
              className="w-full accent-primary"
            />
            <p className="text-xs text-muted-foreground font-mono-tight mt-2">
              ${priceRange[0].toLocaleString()} — ${priceRange[1].toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest font-mono-tight mb-3">Brand</p>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
              {Array.from(new Set(items.map((i: Product) => i.brand))).map((b) => (
                <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-primary"
                    checked={selectedBrands.includes(b)}
                    onChange={() => toggleBrand(b)}
                  />
                  <span className="capitalize">{b.replace(/-/g, " ")}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest font-mono-tight mb-3">Rating</p>
            <div className="space-y-2">
              {[4, 3, 2, 0].map((r) => (
                <label key={r} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    className="accent-primary"
                    checked={minRating === r}
                    onChange={() => { setMinRating(r); setPage(1); }}
                  />
                  <span>{r === 0 ? "Any rating" : `${r}★ & up`}</span>
                </label>
              ))}
            </div>
          </div>
          <button
            onClick={() => {
              setPriceRange([0, priceMax]);
              setSelectedBrands([]);
              setMinRating(0);
              setPage(1);
            }}
            className="text-xs underline text-muted-foreground hover:text-foreground"
          >
            Reset filters
          </button>
        </aside>


        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground font-mono-tight">{filtered.length}</span> products
            </p>
            <div className="flex items-center gap-3">
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value as typeof sort); setPage(1); }}
                className="bg-secondary border-0 rounded-full px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-primary/30"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price · Low to High</option>
                <option value="price-desc">Price · High to Low</option>
                <option value="rating">Top rated</option>
              </select>
              <div className="hidden md:inline-flex rounded-full bg-secondary p-1">
                <button
                  onClick={() => setView("grid")}
                  className={cn("size-8 rounded-full flex items-center justify-center", view === "grid" && "bg-background shadow")}
                  aria-label="Grid view"
                >
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={cn("size-8 rounded-full flex items-center justify-center", view === "list" && "bg-background shadow")}
                  aria-label="List view"
                >
                  <List className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24 border border-dashed border-border rounded-2xl">
              <Filter className="size-8 mx-auto text-muted-foreground mb-3" />
              <p className="font-bold mb-1">No products match these filters</p>
              <p className="text-sm text-muted-foreground">Try widening your price range.</p>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {pageItems.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {pageItems.map((p) => (
                <Link
                  key={p.slug}
                  to="/product/$slug"
                  params={{ slug: p.slug }}
                  className="flex gap-4 p-3 rounded-2xl hover:bg-secondary transition-colors border border-border"
                >
                  <div
                    className="size-24 rounded-xl shrink-0 overflow-hidden bg-secondary"
                    style={{ background: productGradient(p.hue) }}
                  >
                    <img src={productPrimaryImage(p)} alt={p.name} className="size-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-mono-tight uppercase tracking-wider text-muted-foreground">
                      {p.brand}
                    </p>
                    <h3 className="font-bold truncate">{p.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold font-mono-tight">${p.price.toLocaleString()}</p>
                    {p.originalPrice && (
                      <p className="text-xs text-muted-foreground line-through font-mono-tight">
                        ${p.originalPrice.toLocaleString()}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-1 mt-12">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 h-9 rounded-full text-sm font-medium hover:bg-secondary disabled:opacity-40"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }).map((_, i) => {
                const n = i + 1;
                const show = n === 1 || n === totalPages || Math.abs(n - currentPage) <= 1;
                if (!show) {
                  if (n === currentPage - 2 || n === currentPage + 2)
                    return <span key={n} className="px-1 text-muted-foreground">…</span>;
                  return null;
                }
                return (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={cn(
                      "size-9 rounded-full text-sm font-medium font-mono-tight",
                      n === currentPage ? "bg-foreground text-background" : "hover:bg-secondary",
                    )}
                  >
                    {n}
                  </button>
                );
              })}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 h-9 rounded-full text-sm font-medium hover:bg-secondary disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
