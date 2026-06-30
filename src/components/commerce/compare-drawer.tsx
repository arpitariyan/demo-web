import { Link } from "@tanstack/react-router";
import { GitCompare, X, Check, Minus, ChevronUp, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { products } from "@/data/catalog";
import { productPrimaryImage } from "@/lib/product-image";
import { useCompare } from "@/lib/compare";
import { cn } from "@/lib/utils";

export function CompareDrawer() {
  const compare = useCompare();
  const [expanded, setExpanded] = useState(false);

  if (compare.count === 0) return null;
  const items = compare.items.map((s) => products.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <>
      <AnimatePresence>
        {compare.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55]"
            onClick={() => compare.setOpen(false)}
          >
            <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={{ y: compare.open ? 0 : "calc(100% - 64px)" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-0 left-0 right-0 z-[56] bg-background border-t border-border shadow-2xl rounded-t-3xl"
      >
        <button
          onClick={() => compare.setOpen(!compare.open)}
          className="w-full h-16 px-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              <GitCompare className="size-4" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold">Compare ({compare.count})</p>
              <p className="text-[11px] text-muted-foreground font-mono-tight uppercase tracking-widest">
                {compare.open ? "Click to minimize" : "Click to expand"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground hidden sm:inline">Up to 4 items</span>
            {compare.open ? <ChevronDown className="size-5" /> : <ChevronUp className="size-5" />}
          </div>
        </button>

        <AnimatePresence>
          {compare.open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border overflow-hidden"
            >
              <div className="max-h-[70vh] overflow-y-auto p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold">Side-by-side comparison</h3>
                  <button
                    onClick={() => {
                      compare.clear();
                      compare.setOpen(false);
                    }}
                    className="text-xs underline text-muted-foreground hover:text-foreground"
                  >
                    Clear all
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse">
                    <thead>
                      <tr>
                        <th className="text-left text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground py-2 w-32"></th>
                        {items.map((p) => (
                          <th key={p.slug} className="text-left p-2 align-top min-w-[180px]">
                            <div className="relative">
                              <button
                                onClick={() => compare.toggle(p.slug)}
                                className="absolute -top-1 -right-1 z-10 size-6 rounded-full bg-foreground text-background flex items-center justify-center"
                                aria-label="Remove"
                              >
                                <X className="size-3" />
                              </button>
                              <Link to="/product/$slug" params={{ slug: p.slug }} onClick={() => compare.setOpen(false)}>
                                <div className="aspect-square rounded-xl overflow-hidden bg-secondary mb-2">
                                  <img src={productPrimaryImage(p)} alt={p.name} className="size-full object-cover" />
                                </div>
                                <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                                  {p.brand.replace(/-/g, " ")}
                                </p>
                                <p className="text-sm font-bold leading-tight line-clamp-2">{p.name}</p>
                              </Link>
                            </div>
                          </th>
                        ))}
                        {Array.from({ length: 4 - items.length }).map((_, i) => (
                          <th key={i} className="p-2 min-w-[180px]">
                            <div className="aspect-square rounded-xl border-2 border-dashed border-border flex items-center justify-center text-muted-foreground">
                              <span className="text-xs">Add item</span>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="text-sm">
                      <CompareRow label="Price" items={items} render={(p) => <span className="font-bold font-mono-tight">${p.price.toLocaleString()}</span>} />
                      <CompareRow label="Rating" items={items} render={(p) => <span className="font-mono-tight">{p.rating.toFixed(1)} ★ ({p.reviewCount})</span>} />
                      <CompareRow label="Category" items={items} render={(p) => <span className="capitalize">{p.category.replace(/-/g, " ")}</span>} />
                      <CompareRow label="In stock" items={items} render={(p) => p.stock > 0 ? <Check className="size-4 text-success" /> : <Minus className="size-4 text-muted-foreground" />} />
                      <CompareRow label="Delivery" items={items} render={(p) => <span className="text-xs">{p.delivery}</span>} />
                      <CompareRow label="Warranty" items={items} render={(p) => <span className="text-xs">{p.warranty?.split(".")[0] ?? "Standard"}</span>} />
                      <CompareRow label="Highlights" items={items} render={(p) => (
                        <ul className="text-xs space-y-1">
                          {p.highlights.slice(0, 3).map((h) => <li key={h}>• {h}</li>)}
                        </ul>
                      )} />
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function CompareRow({ label, items, render }: { label: string; items: ReturnType<typeof products.filter>; render: (p: (typeof products)[number]) => React.ReactNode }) {
  return (
    <tr className="border-t border-border">
      <td className="py-3 text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground align-top">{label}</td>
      {items.map((p) => (
        <td key={p.slug} className="py-3 px-2 align-top">{render(p)}</td>
      ))}
      {Array.from({ length: 4 - items.length }).map((_, i) => (
        <td key={i} className="py-3 px-2 text-muted-foreground/30">—</td>
      ))}
    </tr>
  );
}

// Reusable function to add the compare class
export const _unused = cn;
