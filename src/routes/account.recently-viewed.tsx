import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/commerce/product-card";
import { products } from "@/data/catalog";
import { useRecent } from "@/lib/store";

export const Route = createFileRoute("/account/recently-viewed")({
  head: () => ({ meta: [{ title: "Recently viewed — AXON" }] }),
  component: () => {
    const recent = useRecent();
    const items = recent.items.map((s) => products.find((p) => p.slug === s)).filter(Boolean) as typeof products;
    return (
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-6">Recently viewed</h1>
        {items.length === 0 ? (
          <p className="text-muted-foreground">No history yet — products you view will appear here.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    );
  },
});
