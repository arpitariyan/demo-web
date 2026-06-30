import { createFileRoute, Link } from "@tanstack/react-router";
import { categories } from "@/data/catalog";
import { productGradient } from "@/lib/product-image";
import { Section } from "@/components/site/section";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "All Categories — AXON" },
      { name: "description", content: "Browse every category across the AXON marketplace." },
      { property: "og:title", content: "All Categories — AXON" },
      { property: "og:description", content: "Computing, audio, wearables, cameras, fashion, and more." },
    ],
  }),
  component: () => (
    <Section eyebrow="Catalog" title="All categories">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to="/category/$slug"
            params={{ slug: c.slug }}
            className="group rounded-2xl overflow-hidden bg-secondary aspect-[4/5] relative"
          >
            <div className="absolute inset-0" style={{ background: productGradient(c.hue) }} />
            {c.image && (
              <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 size-full object-cover group-hover:scale-105 transition-transform duration-700" />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
              <p className="text-[10px] font-mono-tight uppercase tracking-widest opacity-70 mb-1">
                {c.productCount} products
              </p>
              <h3 className="text-xl font-bold tracking-tight group-hover:translate-x-1 transition-transform">
                {c.name}
              </h3>
              <p className="text-xs opacity-80 mt-1">{c.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  ),
});
