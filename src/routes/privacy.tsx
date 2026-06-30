import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/section";

const sections = [
  { h: "Information we collect", b: "Account details, order history, device identifiers, and usage telemetry strictly required to operate the marketplace." },
  { h: "How we use information", b: "To process orders, personalize discovery, prevent fraud, and improve the product. We never sell personal data." },
  { h: "Sharing", b: "We share data only with sellers fulfilling your order, payment processors, and logistics partners under contract." },
  { h: "Your rights", b: "Access, correction, export, and deletion are available from your account settings at any time." },
  { h: "Cookies", b: "We use first-party cookies for sessions and preferences, plus opt-in analytics cookies." },
  { h: "Contact", b: "Email privacy@axon.demo for any privacy-related request. We respond within 14 days." },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy policy — AXON" }] }),
  component: () => (
    <Section eyebrow="Legal" title="Privacy policy">
      <div className="max-w-3xl space-y-8">
        <p className="text-sm text-muted-foreground">Last updated: 12 January 2025</p>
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
