import { Link } from "@tanstack/react-router";
import { Eye, GitCompare, Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/data/types";
import { productPrimaryImage } from "@/lib/product-image";
import { useWishlist } from "@/lib/store";
import { useCompare, useQuickView } from "@/lib/compare";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const wish = useWishlist();
  const compare = useCompare();
  const qv = useQuickView();
  const active = wish.has(product.slug);
  const comparing = compare.has(product.slug);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.4), duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link to="/product/$slug" params={{ slug: product.slug }} className="block">
        <div className="relative aspect-square bg-secondary rounded-2xl overflow-hidden mb-4 ring-1 ring-border/60">
          <img
            src={productPrimaryImage(product)}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-foreground text-background text-[9px] font-mono-tight px-2 py-1 uppercase tracking-wider rounded">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute bottom-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-1 rounded font-mono-tight">
              -{discount}%
            </span>
          )}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              type="button"
              aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
              onClick={(e) => {
                e.preventDefault();
                wish.toggle(product.slug);
              }}
              className={cn(
                "size-9 bg-background/90 backdrop-blur rounded-full flex items-center justify-center transition-all shadow-sm",
                "opacity-0 group-hover:opacity-100",
                active && "opacity-100",
              )}
            >
              <Heart className={cn("size-4", active && "fill-accent text-accent")} />
            </button>
            <button
              type="button"
              aria-label="Quick view"
              onClick={(e) => {
                e.preventDefault();
                qv.open(product.slug);
              }}
              className="size-9 bg-background/90 backdrop-blur rounded-full flex items-center justify-center transition-all shadow-sm opacity-0 group-hover:opacity-100"
            >
              <Eye className="size-4" />
            </button>
            <button
              type="button"
              aria-label={comparing ? "Remove from compare" : "Add to compare"}
              onClick={(e) => {
                e.preventDefault();
                compare.toggle(product.slug);
                if (!comparing) compare.setOpen(true);
              }}
              className={cn(
                "size-9 bg-background/90 backdrop-blur rounded-full flex items-center justify-center transition-all shadow-sm",
                "opacity-0 group-hover:opacity-100",
                comparing && "opacity-100 bg-primary text-primary-foreground",
              )}
            >
              <GitCompare className="size-4" />
            </button>
          </div>
        </div>
      </Link>
      <div className="space-y-1.5">
        <Link
          to="/brand/$slug"
          params={{ slug: product.brand }}
          className="text-[10px] text-muted-foreground font-mono-tight uppercase tracking-wider hover:text-primary"
        >
          {product.brand.replace(/-/g, " ")}
        </Link>
        <Link to="/product/$slug" params={{ slug: product.slug }}>
          <h4 className="font-medium text-[15px] leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h4>
        </Link>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Star className="size-3 fill-accent text-accent" />
          <span className="font-mono-tight font-medium text-foreground">{product.rating.toFixed(1)}</span>
          <span>({product.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-[15px] font-bold font-mono-tight">${product.price.toLocaleString()}</span>
          {product.originalPrice && (
            <span className="text-[11px] text-muted-foreground line-through font-mono-tight">
              ${product.originalPrice.toLocaleString()}
            </span>
          )}
          {discount > 0 && (
            <span className="text-[10px] text-success font-bold font-mono-tight">-{discount}%</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
