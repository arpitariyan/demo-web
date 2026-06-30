import { createFileRoute } from "@tanstack/react-router";
import { ProductCard } from "@/components/commerce/product-card";
import { Section } from "@/components/site/section";
import { products } from "@/data/catalog";

export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Today's Deals — AXON" },
      { name: "description", content: "Every discounted product, in one place." },
      { property: "og:title", content: "Today's Deals — AXON" },
      { property: "og:description", content: "Save on premium tech and design." },
    ],
  }),
  component: () => {
    const deals = products.filter((p) => p.originalPrice);
    return (
      <Section eyebrow="Save more" title={`Today's deals (${deals.length})`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {deals.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>
    );
  },
});
