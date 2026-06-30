import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { addresses } from "@/data/catalog";

export const Route = createFileRoute("/account/addresses")({
  head: () => ({ meta: [{ title: "Addresses — AXON" }] }),
  component: () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Saved addresses</h1>
        <button className="rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-bold inline-flex items-center gap-2">
          <Plus className="size-4" /> Add
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((a) => (
          <div key={a.id} className="rounded-2xl border border-border p-6">
            <div className="flex justify-between items-start mb-2">
              <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">{a.label}</p>
              {a.default && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-primary/15 text-primary uppercase">
                  Default
                </span>
              )}
            </div>
            <p className="font-bold">{a.name}</p>
            <p className="text-sm text-muted-foreground mt-1">
              {a.line1}
              {a.line2 ? `, ${a.line2}` : ""}
            </p>
            <p className="text-sm text-muted-foreground">
              {a.city} {a.postal}, {a.country}
            </p>
            <p className="text-sm text-muted-foreground mt-1">{a.phone}</p>
            <div className="flex gap-2 mt-4">
              <button className="text-xs font-bold underline">Edit</button>
              <button className="text-xs font-bold text-muted-foreground underline">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
});
