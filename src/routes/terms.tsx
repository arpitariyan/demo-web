import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/section";

const sections = [
  { h: "Acceptance", b: "By using AXON you agree to these terms and our privacy policy." },
  { h: "Accounts", b: "You're responsible for activity under your account and keeping credentials secure." },
  { h: "Purchases", b: "All listed prices include applicable taxes. Orders are subject to availability." },
  { h: "Returns", b: "Most items are eligible for return within 30 days in original condition." },
  { h: "Intellectual property", b: "All marks, content, and software are property of AXON or its licensors." },
  { h: "Limitation of liability", b: "AXON is not liable for indirect damages to the extent permitted by law." },
];

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of service — AXON" }] }),
  component: () => (
    <Section eyebrow="Legal" title="Terms of service">
      <div className="max-w-3xl space-y-8">
        <p className="text-sm text-muted-foreground">Effective: 12 January 2025</p>
        {sections.map((s) => (
          <div key={s.h}>
            <h2 className="text-xl font-bold mb-2">{s.h}</h2>
            <p className="text-muted-foreground">{s.b}</p>
          </div>
        ))}
      </div>
    </Section>
  ),
});
