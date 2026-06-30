import { Link } from "@tanstack/react-router";
import { Github, Instagram, Twitter } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-tighter inline-block mb-3">
              AXON<span className="text-primary">.</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs mb-6">
              The premium multi-vendor marketplace for considered technology, design, and craft.
            </p>
            <div className="flex gap-2">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="size-9 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {[
            {
              title: "Shop",
              links: [
                { to: "/categories", label: "All categories" },
                { to: "/deals", label: "Daily deals" },
                { to: "/flash-sale", label: "Flash sale" },
                { to: "/brands", label: "Brand directory" },
              ],
            },
            {
              title: "Support",
              links: [
                { to: "/help", label: "Help center" },
                { to: "/contact", label: "Contact us" },
                { to: "/faq", label: "FAQs" },
                { to: "/account/orders", label: "Track order" },
              ],
            },
            {
              title: "Company",
              links: [
                { to: "/about", label: "About AXON" },
                { to: "/privacy", label: "Privacy" },
                { to: "/terms", label: "Terms" },
                { to: "/help", label: "Sustainability" },
              ],
            },
          ].map((col) => (
            <div key={col.title} className="flex flex-col gap-3 text-sm">
              <span className="font-bold uppercase text-[10px] font-mono-tight tracking-widest text-muted-foreground mb-1">
                {col.title}
              </span>
              {col.links.map((l) => (
                <Link key={l.label} to={l.to} className="text-muted-foreground hover:text-foreground transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[10px] font-mono-tight text-muted-foreground uppercase tracking-widest">
            © 2026 AXON Technologies — A frontend demo concept
          </p>
          <p className="text-[10px] font-mono-tight text-muted-foreground uppercase tracking-widest">
            Secure · Visa · MC · Amex · PayPal
          </p>
        </div>
      </div>
    </footer>
  );
}
