import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { Section } from "@/components/site/section";
import { products } from "@/data/catalog";
import { useWishlist } from "@/lib/store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Wishlist — AXON" },
      { name: "description", content: "Items you've saved for later." },
    ],
  }),
  component: Wishlist,
});

function Wishlist() {
  const wish = useWishlist();
  const items = products.filter((p) => wish.items.includes(p.slug));

  return (
    <Section eyebrow="Saved" title={`Your wishlist (${items.length})`}>
      {items.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-border rounded-2xl">
          <Heart className="size-8 mx-auto text-muted-foreground mb-3" />
          <p className="font-bold mb-1">Nothing saved yet</p>
          <p className="text-sm text-muted-foreground mb-6">Tap the heart on any product to save it here.</p>
          <Link to="/categories" className="inline-flex bg-foreground text-background px-5 py-3 rounded-full text-sm font-bold">
            Start browsing
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      )}
    </Section>
  );
}
