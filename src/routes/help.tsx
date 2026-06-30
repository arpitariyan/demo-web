import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditCard, HelpCircle, Package, RefreshCw, Shield, Truck } from "lucide-react";
import { Section } from "@/components/site/section";

const topics = [
  { icon: Package, title: "Orders & shipping", desc: "Track, modify, or cancel an order." },
  { icon: RefreshCw, title: "Returns & refunds", desc: "Start a return within 30 days." },
  { icon: CreditCard, title: "Payments", desc: "Methods, invoices, and billing." },
  { icon: Truck, title: "Delivery", desc: "Express, standard, and pickup." },
  { icon: Shield, title: "Warranty", desc: "Coverage and claim a repair." },
  { icon: HelpCircle, title: "Account & login", desc: "Profile, security, preferences." },
];

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help center — AXON" },
      { name: "description", content: "Get answers, manage orders, and contact our team." },
    ],
  }),
  component: () => (
    <div>
      <div className="bg-secondary border-b border-border">
        <div className="mx-auto max-w-7xl px-4 md:px-6 py-16 text-center">
          <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-3">
            Support
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">How can we help?</h1>
          <div className="max-w-2xl mx-auto">
            <input
              placeholder="Search articles, orders, products…"
              className="w-full h-14 rounded-full border border-border bg-background px-6 text-sm"
            />
          </div>
        </div>
      </div>
      <Section title="Browse topics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topics.map((t) => (
            <Link
              to="/faq"
              key={t.title}
              className="rounded-2xl border border-border p-6 hover:bg-foreground hover:text-background transition-colors"
            >
              <t.icon className="size-6 mb-4 text-primary" />
              <p className="font-bold">{t.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{t.desc}</p>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  ),
});
