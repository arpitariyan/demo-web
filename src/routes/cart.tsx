import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Section } from "@/components/site/section";
import { productBySlug } from "@/data/catalog";
import { productGradient } from "@/lib/product-image";
import { useCart } from "@/lib/store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping Cart — AXON" },
      { name: "description", content: "Review items in your cart before checkout." },
    ],
  }),
  component: Cart,
});

function Cart() {
  const cart = useCart();
  const lines = cart.items
    .map((i) => ({ item: i, product: productBySlug(i.slug)! }))
    .filter((l) => l.product);
  const subtotal = lines.reduce((a, b) => a + b.product.price * b.item.qty, 0);
  const shipping = subtotal > 99 || subtotal === 0 ? 0 : 9;
  const tax = Math.round(subtotal * 0.08);
  const total = subtotal + shipping + tax;

  return (
    <Section eyebrow="Cart" title={`Shopping cart (${cart.count})`}>
      {lines.length === 0 ? (
        <div className="py-24 text-center border border-dashed border-border rounded-2xl">
          <ShoppingBag className="size-8 mx-auto text-muted-foreground mb-3" />
          <p className="font-bold mb-1">Your cart is empty</p>
          <p className="text-sm text-muted-foreground mb-6">Start adding products to build your order.</p>
          <Link to="/categories" className="inline-flex bg-foreground text-background px-5 py-3 rounded-full text-sm font-bold">
            Browse catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-3">
            {lines.map(({ item, product }) => (
              <div key={item.slug + item.color + item.size} className="flex gap-4 p-4 rounded-2xl border border-border">
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="size-24 shrink-0 rounded-xl"
                  style={{ background: productGradient(product.hue) }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-mono-tight uppercase tracking-wider text-muted-foreground">
                    {product.brand}
                  </p>
                  <Link to="/product/$slug" params={{ slug: product.slug }} className="font-bold hover:text-primary">
                    {product.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.color && <>Color: {item.color} · </>}
                    {item.size && <>Size: {item.size}</>}
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="inline-flex items-center border border-border rounded-full">
                      <button
                        onClick={() => cart.setQty(item.slug, item.qty - 1)}
                        className="size-8 flex items-center justify-center"
                        aria-label="Decrease"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold font-mono-tight">{item.qty}</span>
                      <button
                        onClick={() => cart.setQty(item.slug, item.qty + 1)}
                        className="size-8 flex items-center justify-center"
                        aria-label="Increase"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => cart.remove(item.slug)}
                      className="text-xs text-muted-foreground hover:text-destructive inline-flex items-center gap-1"
                    >
                      <Trash2 className="size-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold font-mono-tight">${(product.price * item.qty).toLocaleString()}</p>
                  {product.originalPrice && (
                    <p className="text-xs text-muted-foreground line-through font-mono-tight">
                      ${(product.originalPrice * item.qty).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-2xl border border-border p-6 h-fit sticky top-24">
            <h3 className="font-bold mb-4">Order summary</h3>
            <dl className="space-y-2 text-sm">
              {[
                ["Subtotal", `$${subtotal.toLocaleString()}`],
                ["Shipping", shipping === 0 ? "Free" : `$${shipping}`],
                ["Estimated tax", `$${tax.toLocaleString()}`],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-mono-tight font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-border my-4" />
            <div className="flex justify-between text-base font-bold">
              <span>Total</span>
              <span className="font-mono-tight">${total.toLocaleString()}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-6 block text-center bg-primary text-primary-foreground rounded-full py-3.5 text-sm font-bold hover:scale-[1.01] transition-transform"
            >
              Proceed to checkout
            </Link>
            <p className="text-[11px] text-muted-foreground text-center mt-3">
              Free returns within 30 days
            </p>
          </aside>
        </div>
      )}
    </Section>
  );
}
