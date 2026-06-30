import { createFileRoute } from "@tanstack/react-router";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/site/section";
import { offers } from "@/data/catalog";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers & Coupons — AXON" },
      { name: "description", content: "Active coupons, promo codes, and member offers." },
    ],
  }),
  component: () => (
    <Section eyebrow="Save" title="Active offers">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((o) => (
          <div key={o.id} className="rounded-2xl border border-border p-6 flex justify-between gap-6 items-start">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-mono-tight uppercase tracking-widest text-primary mb-2">{o.discount}</p>
              <h3 className="font-bold mb-1">{o.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{o.description}</p>
              <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                Expires {o.expires}
              </p>
            </div>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(o.code);
                toast.success(`Copied ${o.code}`);
              }}
              className="flex flex-col items-center gap-2 border border-dashed border-foreground rounded-xl px-4 py-3 text-xs font-mono-tight font-bold hover:bg-foreground hover:text-background transition-colors"
            >
              <span>{o.code}</span>
              <Copy className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </Section>
  ),
});
