import { createFileRoute } from "@tanstack/react-router";
import { offers } from "@/data/catalog";

export const Route = createFileRoute("/account/coupons")({
  head: () => ({ meta: [{ title: "Coupons — AXON" }] }),
  component: () => (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Your coupons</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {offers.map((o) => (
          <div key={o.id} className="rounded-2xl border-2 border-dashed border-foreground p-5 flex justify-between gap-4">
            <div>
              <p className="text-[10px] font-mono-tight uppercase tracking-widest text-primary mb-1">{o.discount}</p>
              <p className="font-bold">{o.title}</p>
              <p className="text-xs text-muted-foreground">Expires {o.expires}</p>
            </div>
            <span className="font-mono-tight font-bold self-center text-sm">{o.code}</span>
          </div>
        ))}
      </div>
    </div>
  ),
});
