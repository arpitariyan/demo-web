import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/account/profile")({
  head: () => ({ meta: [{ title: "Profile — AXON" }] }),
  component: () => (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Profile</h1>
      <div className="rounded-2xl border border-border p-6 max-w-2xl space-y-4">
        {[
          ["Name", "Alex Carter"],
          ["Email", "alex@axon.demo"],
          ["Phone", "+44 7700 900245"],
          ["Member since", "March 2024"],
          ["Loyalty tier", "Gold · 4,210 points"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-3 border-b border-border last:border-0">
            <span className="text-sm text-muted-foreground">{k}</span>
            <span className="text-sm font-medium">{v}</span>
          </div>
        ))}
      </div>
    </div>
  ),
});
