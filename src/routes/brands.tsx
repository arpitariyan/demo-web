import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site/section";
import { brands } from "@/data/catalog";
import { productGradient } from "@/lib/product-image";

export const Route = createFileRoute("/brands")({
  head: () => ({
    meta: [
      { title: "Brands — AXON" },
      { name: "description", content: "Curated brands across the AXON marketplace." },
    ],
  }),
  component: () => (
    <Section eyebrow="Directory" title="All brands">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.map((b) => (
          <Link
            key={b.slug}
            to="/brand/$slug"
            params={{ slug: b.slug }}
            className="group rounded-2xl overflow-hidden border border-border p-6 flex flex-col gap-4 hover:bg-foreground hover:text-background transition-colors"
          >
            <div className="aspect-video rounded-xl" style={{ background: productGradient(b.hue) }} />
            <div>
              <h3 className="text-lg font-bold tracking-tight">{b.name}</h3>
              <p className="text-xs text-muted-foreground group-hover:text-background/70 mt-1">{b.tagline}</p>
              <p className="text-[10px] font-mono-tight uppercase tracking-widest mt-3 opacity-60">
                {b.productCount} products
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  ),
});
