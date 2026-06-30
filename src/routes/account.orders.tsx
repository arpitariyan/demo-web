import { createFileRoute, Link } from "@tanstack/react-router";
import { orders, productBySlug } from "@/data/catalog";

export const Route = createFileRoute("/account/orders")({
  head: () => ({ meta: [{ title: "My Orders — AXON" }] }),
  component: () => (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border p-6">
            <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
              <div>
                <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                  Order {o.id} · {o.date}
                </p>
                <h3 className="font-bold mt-1">{o.status}</h3>
              </div>
              <div className="flex gap-2">
                <Link
                  to="/order-tracking/$id"
                  params={{ id: o.id }}
                  className="rounded-full bg-foreground text-background px-4 py-2 text-xs font-bold"
                >
                  Track order
                </Link>
                <button className="rounded-full border border-border px-4 py-2 text-xs font-bold">
                  Invoice
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {o.items.map((it) => {
                const p = productBySlug(it.slug);
                if (!p) return null;
                return (
                  <Link
                    key={it.slug}
                    to="/product/$slug"
                    params={{ slug: p.slug }}
                    className="text-xs px-3 py-1.5 rounded-full bg-secondary hover:bg-foreground hover:text-background"
                  >
                    {p.name} ×{it.qty}
                  </Link>
                );
              })}
            </div>
            <p className="text-right text-sm font-bold font-mono-tight mt-4">Total ${o.total.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  ),
});
