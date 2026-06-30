import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { X, Star, ShoppingBag, Heart, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { productBySlug } from "@/data/catalog";
import { productGallery } from "@/lib/product-image";
import { useCart, useWishlist } from "@/lib/store";
import { useQuickView } from "@/lib/compare";
import { cn } from "@/lib/utils";

export function QuickViewDialog() {
  const qv = useQuickView();
  const cart = useCart();
  const wish = useWishlist();
  const [active, setActive] = useState(0);

  const product = qv.slug ? productBySlug(qv.slug) : undefined;
  const open = !!product;
  const gallery = product ? productGallery(product) : [];
  const discount =
    product?.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <AnimatePresence>
      {open && product && (
        <motion.div
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" onClick={qv.close} />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-4xl max-h-[90vh] overflow-y-auto bg-background rounded-3xl shadow-2xl border border-border"
          >
            <button
              onClick={qv.close}
              className="absolute top-4 right-4 z-10 size-9 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center hover:bg-secondary"
              aria-label="Close quick view"
            >
              <X className="size-4" />
            </button>
            <div className="grid md:grid-cols-2 gap-6 p-6 md:p-8">
              <div className="space-y-3">
                <div className="aspect-square rounded-2xl overflow-hidden bg-secondary">
                  <img src={gallery[active]} alt={product.name} className="size-full object-cover" />
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {gallery.map((g, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={cn(
                        "aspect-square rounded-lg overflow-hidden bg-secondary transition-all",
                        active === i ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-70 hover:opacity-100",
                      )}
                    >
                      <img src={g} alt="" className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col">
                <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-2">
                  {product.brand.replace(/-/g, " ")}
                </p>
                <h2 className="text-2xl font-bold tracking-tight mb-3">{product.name}</h2>
                <div className="flex items-center gap-2 text-sm mb-4">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={cn("size-3.5", i < Math.round(product.rating) ? "fill-accent text-accent" : "text-muted-foreground/30")}
                      />
                    ))}
                  </div>
                  <span className="font-mono-tight font-bold">{product.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
                </div>

                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-3xl font-bold font-mono-tight">${product.price.toLocaleString()}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through font-mono-tight">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                  )}
                  {discount > 0 && (
                    <span className="bg-success/15 text-success text-xs font-bold px-2 py-1 rounded font-mono-tight">
                      SAVE {discount}%
                    </span>
                  )}
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-4">
                  {product.description}
                </p>

                <ul className="space-y-1.5 mb-6">
                  {product.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">●</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-4">
                  <span className="text-success">●</span> In stock · {product.stock} available · {product.delivery}
                </div>

                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      cart.add(product.slug);
                      toast.success("Added to cart", { description: product.name });
                      qv.close();
                    }}
                    className="flex-1 bg-foreground text-background py-3 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 hover:scale-[1.01] transition-transform"
                  >
                    <ShoppingBag className="size-4" /> Add to cart
                  </button>
                  <button
                    onClick={() => wish.toggle(product.slug)}
                    className={cn(
                      "size-12 rounded-full border border-border flex items-center justify-center",
                      wish.has(product.slug) && "bg-accent/15 border-accent text-accent",
                    )}
                    aria-label="Wishlist"
                  >
                    <Heart className={cn("size-4", wish.has(product.slug) && "fill-accent")} />
                  </button>
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    onClick={qv.close}
                    className="flex-1 sm:flex-initial border border-border py-3 px-5 rounded-full text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-secondary"
                  >
                    Full details <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
