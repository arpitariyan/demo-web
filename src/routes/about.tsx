import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/section";

const stats = [
  { v: "2.4M", l: "Members worldwide" },
  { v: "1,800+", l: "Curated brands" },
  { v: "42", l: "Countries served" },
  { v: "4.8★", l: "Average rating" },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AXON" },
      { name: "description", content: "AXON is a curated marketplace for considered technology." },
    ],
  }),
  component: () => (
    <div>
      <div className="bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-20">
          <p className="text-[11px] font-mono-tight uppercase tracking-widest text-accent mb-4">
            About AXON
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">
            A marketplace built around considered technology.
          </h1>
          <p className="text-lg opacity-70 mt-6 max-w-2xl">
            We connect independent makers, engineers, and brands with the people who care about
            the products they live with — without the noise.
          </p>
        </div>
      </div>
      <Section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-4xl font-bold tracking-tight font-mono-tight">{s.v}</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.l}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Principles" title="What we believe">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { t: "Quality over quantity", d: "Every product is reviewed by our editorial team before listing." },
            { t: "Transparent pricing", d: "No hidden fees. Sellers see exactly what we take." },
            { t: "Built to last", d: "We favour repairable, modular, and well-supported gear." },
          ].map((p) => (
            <div key={p.t} className="rounded-2xl border border-border p-6">
              <p className="font-bold mb-2">{p.t}</p>
              <p className="text-sm text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
});
