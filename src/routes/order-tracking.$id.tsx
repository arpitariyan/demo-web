import { createFileRoute, notFound } from "@tanstack/react-router";
import { CheckCircle2, Circle, Package, Truck } from "lucide-react";
import { Section } from "@/components/site/section";
import { orders, productBySlug } from "@/data/catalog";
import type { Order } from "@/data/types";

export const Route = createFileRoute("/order-tracking/$id")({
  loader: ({ params }): { order: Order } => {
    const order = orders.find((o) => o.id === params.id);
    if (!order) throw notFound();
    return { order };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `Tracking ${loaderData.order.id} — AXON` : "Order tracking" }],
  }),
  component: () => {
    const { order } = Route.useLoaderData() as { order: Order };
    return (
      <Section eyebrow={`Order ${order.id}`} title={order.status}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-6">
              <Truck className="size-5 text-primary" />
              <p className="font-bold">Estimated delivery: today</p>
            </div>
            <ol className="space-y-5">
              {order.tracking?.map((t) => (
                <li key={t.step} className="flex gap-4">
                  <div className="shrink-0">
                    {t.done ? (
                      <CheckCircle2 className="size-5 text-success" />
                    ) : (
                      <Circle className="size-5 text-muted-foreground" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold">{t.step}</p>
                    <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                      {t.date}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="rounded-2xl border border-border p-6 h-fit">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Package className="size-4" /> Items
            </h3>
            <div className="space-y-3">
              {order.items.map((it) => {
                const p = productBySlug(it.slug);
                if (!p) return null;
                return (
                  <div key={it.slug} className="flex justify-between gap-3 text-sm">
                    <span className="truncate">
                      {p.name} <span className="text-muted-foreground">×{it.qty}</span>
                    </span>
                    <span className="font-mono-tight font-bold">${(p.price * it.qty).toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-border my-4" />
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="font-mono-tight">${order.total.toLocaleString()}</span>
            </div>
          </aside>
        </div>
      </Section>
    );
  },
});
