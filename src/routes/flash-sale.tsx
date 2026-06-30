import { createFileRoute } from "@tanstack/react-router";
import { Countdown } from "@/components/commerce/countdown";
import { ProductCard } from "@/components/commerce/product-card";
import { Section } from "@/components/site/section";
import { productsByTag } from "@/data/catalog";

export const Route = createFileRoute("/flash-sale")({
  head: () => ({
    meta: [
      { title: "Flash Sale — AXON" },
      { name: "description", content: "Time-limited deals on premium technical gear." },
      { property: "og:title", content: "Flash Sale — AXON" },
      { property: "og:description", content: "Up to 40% off technical gear, today only." },
    ],
  }),
  component: () => {
    const items = productsByTag("flash-sale");
    return (
      <div>
        <div className="bg-foreground text-background">
          <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 text-center">
            <p className="text-[11px] font-mono-tight uppercase tracking-widest text-accent mb-3">
              Limited release
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Flash Sale</h1>
            <div className="flex justify-center">
              <Countdown hours={8} />
            </div>
          </div>
        </div>
        <Section title="All flash sale items">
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
