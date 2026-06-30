import { createFileRoute } from "@tanstack/react-router";
import { Coins } from "lucide-react";

export const Route = createFileRoute("/account/rewards")({
  head: () => ({ meta: [{ title: "Rewards — AXON" }] }),
  component: () => (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Rewards</h1>
      <div className="rounded-3xl bg-foreground text-background p-8 mb-6">
        <Coins className="size-6 text-accent mb-4" />
        <p className="text-[11px] font-mono-tight uppercase tracking-widest opacity-70 mb-2">
          Available balance
        </p>
        <p className="text-5xl font-bold tracking-tight font-mono-tight">4,210 pts</p>
        <p className="text-sm opacity-70 mt-2">Equivalent to $42.10 in store credit.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { t: "Earn 2× points", d: "On all audio category purchases this month." },
          { t: "Birthday bonus", d: "500 bonus points credited annually." },
          { t: "Refer a friend", d: "Both get 1,000 pts on first order." },
        ].map((p) => (
          <div key={p.t} className="rounded-2xl border border-border p-5">
            <p className="font-bold mb-1">{p.t}</p>
            <p className="text-sm text-muted-foreground">{p.d}</p>
          </div>
        ))}
      </div>
    </div>
  ),
});
