import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductCard } from "@/components/commerce/product-card";
import { Section } from "@/components/site/section";
import { brandBySlug, productsByBrand } from "@/data/catalog";
import type { Brand, Product } from "@/data/types";
import { productGradient } from "@/lib/product-image";

export const Route = createFileRoute("/brand/$slug")({
  loader: ({ params }): { brand: Brand; items: Product[] } => {
    const brand = brandBySlug(params.slug);
    if (!brand) throw notFound();
    return { brand, items: productsByBrand(params.slug) };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.brand.name} — AXON` },
          { name: "description", content: loaderData.brand.tagline },
          { property: "og:title", content: `${loaderData.brand.name} — AXON` },
          { property: "og:description", content: loaderData.brand.tagline },
        ]
      : [],
  }),
  component: () => {
    const { brand, items } = Route.useLoaderData() as { brand: Brand; items: Product[] };
    return (
      <div>
        <div
          className="relative h-72 flex items-end px-4 md:px-6"
          style={{ background: productGradient(brand.hue) }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
          <div className="mx-auto max-w-7xl w-full pb-10 relative">
            <p className="text-[11px] font-mono-tight uppercase tracking-widest text-foreground/60 mb-2">
              Brand
            </p>
            <h1 className="text-5xl font-bold tracking-tight">{brand.name}</h1>
            <p className="text-foreground/70 mt-2">{brand.tagline}</p>
          </div>
        </div>
        <Section title={`${items.length} products from ${brand.name}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </Section>
      </div>
    );
  },
});
