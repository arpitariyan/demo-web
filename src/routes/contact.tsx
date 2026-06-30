import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { toast } from "sonner";
import { Section } from "@/components/site/section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AXON" },
      { name: "description", content: "Talk to our concierge team." },
    ],
  }),
  component: () => (
    <Section eyebrow="Contact" title="Get in touch">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Message sent — we'll reply within 24h.");
            (e.currentTarget as HTMLFormElement).reset();
          }}
          className="rounded-2xl border border-border p-6 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Full name" className="h-12 rounded-xl border border-border bg-background px-4 text-sm" />
            <input required type="email" placeholder="Email" className="h-12 rounded-xl border border-border bg-background px-4 text-sm" />
          </div>
          <input placeholder="Subject" className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm" />
          <textarea required placeholder="How can we help?" rows={6} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm" />
          <button className="rounded-full bg-foreground text-background h-12 px-8 text-sm font-bold">
            Send message
          </button>
        </form>
        <aside className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: "concierge@axon.demo" },
            { icon: Phone, label: "Phone", value: "+44 20 7946 0058" },
            { icon: MessageSquare, label: "Live chat", value: "24/7 in-app support" },
            { icon: MapPin, label: "HQ", value: "12 Curzon St, London W1J" },
          ].map((c) => (
            <div key={c.label} className="rounded-2xl border border-border p-5 flex gap-4">
              <c.icon className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">
                  {c.label}
                </p>
                <p className="font-bold mt-0.5">{c.value}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
    </Section>
  ),
});
