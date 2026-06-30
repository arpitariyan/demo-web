import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/order-success")({
  head: () => ({
    meta: [{ title: "Order Confirmed — AXON" }],
  }),
  component: () => (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center animate-entrance">
      <div className="size-16 rounded-full bg-success/15 text-success grid place-items-center mx-auto mb-6">
        <CheckCircle2 className="size-8" />
      </div>
      <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-3">
        Order #AXN-48202
      </p>
      <h1 className="text-4xl font-bold tracking-tight mb-3">Thank you, Alex.</h1>
      <p className="text-muted-foreground mb-8">
        Your order is confirmed and a receipt has been sent to your inbox. You'll get tracking details once it ships.
      </p>
      <div className="rounded-2xl border border-border p-6 text-left max-w-md mx-auto mb-8">
        <Row k="Estimated delivery" v="Thu, Jul 2" />
        <Row k="Shipping to" v="London, UK" />
        <Row k="Payment" v="Visa •••• 4242" />
      </div>
      <div className="flex gap-3 justify-center">
        <Link
          to="/account/orders"
          className="bg-foreground text-background rounded-full px-6 py-3 text-sm font-bold"
        >
          View order
        </Link>
        <Link to="/" className="rounded-full border border-border px-6 py-3 text-sm font-bold">
          Continue shopping
        </Link>
      </div>
    </div>
  ),
});

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-border last:border-0 text-sm">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-mono-tight font-medium">{v}</span>
    </div>
  );
}
