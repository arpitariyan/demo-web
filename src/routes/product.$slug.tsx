import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronRight, Heart, Minus, Plus, Shield, Star, Truck, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/site/section";
import { ProductCard } from "@/components/commerce/product-card";
import { products, productBySlug, reviews } from "@/data/catalog";
import { productGallery, productGradient } from "@/lib/product-image";
import { useCart, useRecent, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

import type { Product } from "@/data/types";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }): { product: Product } => {
    const product = productBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — AXON` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: loaderData.product.name },
          { property: "og:description", content: loaderData.product.description },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-7xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold mb-2">Product not found</h1>
      <p className="text-muted-foreground mb-6">This item may have sold out or moved.</p>
      <Link to="/categories" className="text-primary font-bold underline">
        Browse the catalog
      </Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const cart = useCart();
  const wish = useWishlist();
  const recent = useRecent();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product.colors?.[0]?.name);
  const [size, setSize] = useState(product.sizes?.[0]);
  const [activeImg, setActiveImg] = useState(0);
  const [tab, setTab] = useState<"highlights" | "specs" | "reviews" | "faqs">("highlights");

  useEffect(() => {
    recent.push(product.slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  const gallery = productGallery(product);

  return (
    <div className="pb-32 animate-entrance">
      {/* Breadcrumb */}
      <nav className="mx-auto max-w-7xl px-4 md:px-6 pt-6 pb-2 text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground flex items-center gap-1 flex-wrap">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="size-3" />
        <Link to="/categories" className="hover:text-foreground">Catalog</Link>
        <ChevronRight className="size-3" />
        <Link to="/category/$slug" params={{ slug: product.category }} className="hover:text-foreground">
          {product.category.replace(/-/g, " ")}
        </Link>
        <ChevronRight className="size-3" />
        <span className="text-foreground truncate">{product.name}</span>
      </nav>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-4 md:px-6 py-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-4">
          <motion.div
            key={activeImg}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="aspect-square rounded-3xl overflow-hidden bg-secondary"
            style={{ background: productGradient(product.hue) }}
          >
            <img
              src={gallery[activeImg]}
              alt={product.name}
              className="size-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-5 gap-2 md:gap-3">
            {gallery.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cn(
                  "aspect-square rounded-xl overflow-hidden transition-all bg-secondary",
                  activeImg === i ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-70 hover:opacity-100",
                )}
                aria-label={`View image ${i + 1}`}
              >
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-4 flex-wrap">
            {product.badge && (
              <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-1 rounded font-mono-tight uppercase tracking-wider">
                {product.badge}
              </span>
            )}
            <Link
              to="/brand/$slug"
              params={{ slug: product.brand }}
              className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground hover:text-primary"
            >
              By {product.brand.replace(/-/g, " ")}
            </Link>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{product.name}</h1>
          <div className="flex items-center gap-3 mb-6 text-sm">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn("size-4", i < Math.round(product.rating) ? "fill-accent text-accent" : "text-muted-foreground/30")}
                />
              ))}
            </div>
            <span className="font-bold font-mono-tight">{product.rating.toFixed(1)}</span>
            <span className="text-muted-foreground">·</span>
            <button onClick={() => setTab("reviews")} className="text-muted-foreground hover:text-primary">
              {product.reviewCount.toLocaleString()} reviews
            </button>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-bold font-mono-tight">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-base text-muted-foreground line-through font-mono-tight">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
            {discount > 0 && (
              <span className="bg-success/15 text-success text-xs font-bold px-2 py-1 rounded font-mono-tight">
                SAVE {discount}%
              </span>
            )}
          </div>

          {/* Offers */}
          <div className="space-y-2 mb-6">
            {[
              { t: "Bank Offer", d: "10% instant discount on AXON Card · max $40" },
              { t: "Free expedited shipping", d: "Order in the next 4 hours" },
              { t: "Trade-in available", d: "Get up to $200 credit" },
            ].map((o) => (
              <div key={o.t} className="flex items-start gap-3 p-3 rounded-xl border border-border">
                <div className="size-6 rounded-full bg-success/15 text-success flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="size-3.5" />
                </div>
                <div className="text-sm">
                  <p className="font-bold">{o.t}</p>
                  <p className="text-muted-foreground text-xs">{o.d}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Color */}
          {product.colors && (
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-widest mb-3 font-mono-tight">
                Color · <span className="text-muted-foreground">{color}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map((c: { name: string; hex: string }) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    className={cn(
                      "size-9 rounded-full border-2 transition-all",
                      color === c.name ? "ring-2 ring-foreground ring-offset-2 ring-offset-background border-background" : "border-border",
                    )}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size */}
          {product.sizes && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-bold uppercase tracking-widest font-mono-tight">Size</p>
                <button className="text-[11px] underline text-muted-foreground">Size chart</button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((s: string) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={cn(
                      "py-2.5 rounded-lg text-sm font-medium border transition-colors",
                      size === s ? "bg-foreground text-background border-foreground" : "border-border hover:border-foreground",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + actions */}
          <div className="flex items-center gap-3 mb-6">
            <div className="inline-flex items-center border border-border rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-10 flex items-center justify-center" aria-label="Decrease">
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold font-mono-tight">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="size-10 flex items-center justify-center" aria-label="Increase">
                <Plus className="size-4" />
              </button>
            </div>
            <button
              onClick={() => wish.toggle(product.slug)}
              className={cn(
                "size-11 rounded-full border border-border flex items-center justify-center transition-colors",
                wish.has(product.slug) && "bg-accent/15 border-accent text-accent",
              )}
              aria-label="Wishlist"
            >
              <Heart className={cn("size-4", wish.has(product.slug) && "fill-accent")} />
            </button>
            <div className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground ml-auto">
              <span className="text-success">●</span> In stock · {product.stock} left
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={() => {
                cart.add(product.slug, qty, { color, size });
                toast.success("Added to cart", { description: product.name });
              }}
              className="flex-1 bg-foreground text-background py-4 rounded-full text-sm font-bold hover:scale-[1.01] transition-transform"
            >
              Add to cart
            </button>
            <Link
              to="/checkout"
              onClick={() => cart.add(product.slug, qty, { color, size })}
              className="flex-1 bg-primary text-primary-foreground py-4 rounded-full text-sm font-bold text-center hover:scale-[1.01] transition-transform"
            >
              Buy now
            </Link>
          </div>

          {/* Service strip */}
          <div className="grid grid-cols-3 gap-3 mb-6 text-xs">
            {[
              { Icon: Truck, label: product.delivery },
              { Icon: RotateCcw, label: "30-day returns" },
              { Icon: Shield, label: "2-year warranty" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-start gap-1 p-3 rounded-xl bg-secondary">
                <Icon className="size-4 text-primary" />
                <span className="font-medium leading-tight">{label}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
        </div>
      </section>

      {/* Tabs */}
      <Section className="!pt-6">
        <div className="border-b border-border flex gap-6 mb-8 overflow-x-auto">
          {(["highlights", "specs", "reviews", "faqs"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "py-3 text-sm font-bold uppercase tracking-widest font-mono-tight border-b-2 -mb-px transition-colors whitespace-nowrap",
                tab === t ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "highlights" && (
          <div className="grid lg:grid-cols-[1fr_320px] gap-8 max-w-5xl">
            <ul className="grid md:grid-cols-2 gap-3">
              {product.highlights.map((h: string) => (
                <li key={h} className="flex items-start gap-3 p-4 rounded-xl bg-secondary">
                  <Check className="size-4 text-primary mt-0.5 shrink-0" />
                  <span className="text-sm font-medium">{h}</span>
                </li>
              ))}
            </ul>
            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-border">
                <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-1">Return policy</p>
                <p className="text-sm">{product.returnPolicy ?? "30-day free returns."}</p>
              </div>
              <div className="p-4 rounded-xl border border-border">
                <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-1">Warranty</p>
                <p className="text-sm">{product.warranty ?? "2-year warranty included."}</p>
              </div>
              <div className="p-4 rounded-xl border border-border">
                <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-1">Sold by</p>
                <p className="text-sm font-bold">{product.seller}</p>
                <p className="text-xs text-muted-foreground mt-1">Verified marketplace partner</p>
              </div>
            </div>
          </div>
        )}
        {tab === "specs" && (
          <dl className="grid md:grid-cols-2 gap-x-12 gap-y-2 max-w-3xl">
            {product.specs.map((s: { label: string; value: string }) => (
              <div key={s.label} className="flex justify-between py-3 border-b border-border">
                <dt className="text-sm font-medium">{s.label}</dt>
                <dd className="text-sm text-muted-foreground text-right">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {tab === "reviews" && (
          <div className="grid md:grid-cols-2 gap-4">
            {reviews.map((r) => (
              <div key={r.id} className="rounded-2xl border border-border p-5">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-bold text-sm">{r.author}</p>
                    <p className="text-[11px] text-muted-foreground font-mono-tight uppercase tracking-widest">
                      {r.date} {r.verified && "· Verified"}
                    </p>
                  </div>
                  <div className="flex text-accent text-xs">{"★★★★★".slice(0, r.rating)}</div>
                </div>
                <h4 className="font-bold mb-2">{r.title}</h4>
                <p className="text-sm text-muted-foreground">{r.body}</p>
                <p className="text-[11px] text-muted-foreground mt-3">{r.helpful} found this helpful</p>
              </div>
            ))}
          </div>
        )}
        {tab === "faqs" && (
          <div className="max-w-3xl space-y-3">
            {(product.faqs ?? []).map((f, i) => (
              <details key={i} className="group rounded-xl border border-border p-4 open:bg-secondary/50">
                <summary className="cursor-pointer font-bold text-sm flex items-center justify-between list-none">
                  {f.q}
                  <ChevronRight className="size-4 group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        )}
      </Section>

      {/* Related */}
      <Section eyebrow="More like this" title="Frequently bought together">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Section>

      {/* Sticky buy bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-2rem)] max-w-2xl">
        <div className="bg-foreground/95 backdrop-blur text-background px-4 md:px-6 py-3 rounded-full flex items-center gap-3 md:gap-6 shadow-2xl border border-white/10">
          <div className="hidden sm:block min-w-0">
            <p className="text-[10px] font-mono-tight uppercase tracking-widest text-white/50 truncate">{product.name}</p>
            <p className="font-bold font-mono-tight">${product.price.toLocaleString()}</p>
          </div>
          <div className="h-8 w-px bg-white/20 hidden sm:block" />
          <button
            onClick={() => {
              cart.add(product.slug, qty, { color, size });
              toast.success("Added to cart");
            }}
            className="flex-1 sm:flex-initial text-sm font-bold opacity-80 hover:opacity-100 transition-opacity"
          >
            Add to cart
          </button>
          <Link
            to="/checkout"
            onClick={() => cart.add(product.slug, qty, { color, size })}
            className="bg-primary text-primary-foreground px-5 md:px-6 py-2 rounded-full text-sm font-bold"
          >
            Buy now
          </Link>
        </div>
      </div>
    </div>
  );
}
