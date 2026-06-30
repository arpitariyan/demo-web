import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { products } from "@/data/catalog";
import { ProductCard } from "@/components/commerce/product-card";
import { Section } from "@/components/site/section";
import { cn } from "@/lib/utils";

const search = z.object({ q: z.string().optional() });
const PAGE_SIZE = 12;

export const Route = createFileRoute("/search")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Search — AXON" },
      { name: "description", content: "Search the AXON marketplace catalog." },
    ],
  }),
  component: Search,
});

function Search() {
  const { q } = Route.useSearch();
  const base = useMemo(
    () =>
      q
        ? products.filter((p) =>
            [p.name, p.brand, p.category, ...p.tags].join(" ").toLowerCase().includes(q.toLowerCase()),
          )
        : [],
    [q],
  );

  const priceMax = useMemo(() => Math.max(3000, ...base.map((i) => i.price)), [base]);
  const [sort, setSort] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, priceMax]);
  const [minRating, setMinRating] = useState(0);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const sub = base.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1] && p.rating >= minRating,
    );
    const sorted = [...sub];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [base, priceRange, minRating, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <Section eyebrow="Search" title={q ? `Results for "${q}"` : "Search the catalog"}>
      {!q ? (
        <p className="text-muted-foreground">Type a query in the header search bar to find products.</p>
      ) : base.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-border rounded-2xl">
          <p className="font-bold mb-2">No matches for "{q}"</p>
          <Link to="/categories" className="text-primary underline text-sm">
            Browse all categories
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
          <aside className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest font-mono-tight mb-3 flex items-center gap-2">
                <SlidersHorizontal className="size-3.5" /> Price
              </p>
              <input
                type="range"
                min={0}
                max={priceMax}
                step={50}
                value={priceRange[1]}
                onChange={(e) => { setPriceRange([0, Number(e.target.value)]); setPage(1); }}
                className="w-full accent-primary"
              />
              <p className="text-xs text-muted-foreground font-mono-tight mt-2">
                Up to ${priceRange[1].toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest font-mono-tight mb-3">Rating</p>
              <div className="space-y-2">
                {[4, 3, 0].map((r) => (
                  <label key={r} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="srating"
                      className="accent-primary"
                      checked={minRating === r}
                      onChange={() => { setMinRating(r); setPage(1); }}
                    />
                    <span>{r === 0 ? "Any rating" : `${r}★ & up`}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>
          <div>
            <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
              <p className="text-sm text-muted-foreground">
                <span className="font-bold text-foreground font-mono-tight">{filtered.length}</span> results
              </p>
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
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {pageItems.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1 mt-10">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 h-9 rounded-full text-sm font-medium hover:bg-secondary disabled:opacity-40"
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i + 1)}
                    className={cn(
                      "size-9 rounded-full text-sm font-medium font-mono-tight",
                      currentPage === i + 1 ? "bg-foreground text-background" : "hover:bg-secondary",
                    )}
                  >
                    {i + 1}
                  </button>
                ))}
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
        </div>
      )}
    </Section>
  );
}
