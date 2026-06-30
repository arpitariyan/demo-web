import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, CreditCard, Lock } from "lucide-react";
import { productBySlug } from "@/data/catalog";
import { useCart } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — AXON" },
      { name: "description", content: "Complete your AXON order. Demo only." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const cart = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const lines = cart.items.map((i) => ({ item: i, product: productBySlug(i.slug)! })).filter((l) => l.product);
  const subtotal = lines.reduce((a, b) => a + b.product.price * b.item.qty, 0);
  const total = subtotal + (subtotal > 99 ? 0 : 9) + Math.round(subtotal * 0.08);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-12 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
      <div>
        {/* Stepper */}
        <ol className="flex items-center gap-2 mb-10 text-[11px] font-mono-tight uppercase tracking-widest">
          {["Address", "Delivery", "Payment"].map((s, i) => {
            const n = (i + 1) as 1 | 2 | 3;
            return (
              <li key={s} className="flex items-center gap-2">
                <span
                  className={cn(
                    "size-7 rounded-full flex items-center justify-center font-bold text-xs",
                    step >= n ? "bg-foreground text-background" : "bg-secondary text-muted-foreground",
                  )}
                >
                  {step > n ? <Check className="size-3.5" /> : n}
                </span>
                <span className={cn(step >= n ? "text-foreground" : "text-muted-foreground")}>{s}</span>
                {i < 2 && <span className="text-muted-foreground mx-2">—</span>}
              </li>
            );
          })}
        </ol>

        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold tracking-tight mb-2">Shipping address</h2>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Full name" defaultValue="Alex Carter" />
              <Field label="Phone" defaultValue="+44 7700 900245" />
              <Field label="Address line 1" defaultValue="248 Birch Avenue" className="col-span-2" />
              <Field label="Address line 2" defaultValue="Apt 12B" className="col-span-2" />
              <Field label="City" defaultValue="London" />
              <Field label="Postal code" defaultValue="SE1 7TP" />
              <Field label="Country" defaultValue="United Kingdom" className="col-span-2" />
            </div>
            <button
              onClick={() => setStep(2)}
              className="bg-foreground text-background rounded-full px-6 py-3 text-sm font-bold"
            >
              Continue to delivery
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold tracking-tight mb-2">Delivery method</h2>
            <div className="space-y-3">
              {[
                { name: "Standard", time: "3–5 business days", price: "Free" },
                { name: "Expedited", time: "1–2 business days", price: "$9" },
                { name: "Overnight", time: "Next business day", price: "$24" },
              ].map((m, i) => (
                <label key={m.name} className="flex items-center gap-3 p-4 rounded-2xl border border-border cursor-pointer has-[:checked]:border-foreground has-[:checked]:bg-secondary">
                  <input type="radio" name="ship" defaultChecked={i === 0} className="accent-primary" />
                  <div className="flex-1">
                    <p className="font-bold">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.time}</p>
                  </div>
                  <p className="font-bold font-mono-tight">{m.price}</p>
                </label>
              ))}
            </div>
            <button
              onClick={() => setStep(3)}
              className="bg-foreground text-background rounded-full px-6 py-3 text-sm font-bold"
            >
              Continue to payment
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-2xl font-bold tracking-tight mb-2">Payment</h2>
            <div className="space-y-3">
              {["Credit / Debit Card", "PayPal", "Apple Pay", "Bank Transfer"].map((m, i) => (
                <label key={m} className="flex items-center gap-3 p-4 rounded-2xl border border-border cursor-pointer has-[:checked]:border-foreground has-[:checked]:bg-secondary">
                  <input type="radio" name="pay" defaultChecked={i === 0} className="accent-primary" />
                  <CreditCard className="size-4" />
                  <span className="font-bold flex-1">{m}</span>
                </label>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 max-w-md">
              <Field label="Card number" defaultValue="•••• •••• •••• 4242" className="col-span-2" />
              <Field label="Expiry" defaultValue="12 / 28" />
              <Field label="CVC" defaultValue="•••" />
            </div>
            <button
              onClick={() => {
                cart.clear();
                navigate({ to: "/order-success" });
              }}
              className="bg-primary text-primary-foreground rounded-full px-6 py-4 text-sm font-bold inline-flex items-center gap-2"
            >
              <Lock className="size-4" /> Place order · ${total.toLocaleString()}
            </button>
            <p className="text-[11px] text-muted-foreground">Demo only — no real payment is processed.</p>
          </div>
        )}
      </div>

      <aside className="rounded-2xl border border-border p-6 h-fit lg:sticky lg:top-24">
        <h3 className="font-bold mb-4">Order ({lines.length})</h3>
        <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
          {lines.map(({ item, product }) => (
            <div key={item.slug} className="flex gap-3 text-sm">
              <div className="size-12 rounded-lg bg-secondary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="truncate font-medium">{product.name}</p>
                <p className="text-xs text-muted-foreground">Qty {item.qty}</p>
              </div>
              <p className="font-mono-tight font-bold">${(product.price * item.qty).toLocaleString()}</p>
            </div>
          ))}
          {lines.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Cart is empty.{" "}
              <Link to="/categories" className="text-primary underline">
                Add items
              </Link>
            </p>
          )}
        </div>
        <div className="border-t border-border my-4" />
        <div className="space-y-1 text-sm">
          <Row k="Subtotal" v={`$${subtotal.toLocaleString()}`} />
          <Row k="Shipping" v={subtotal > 99 ? "Free" : "$9"} />
          <Row k="Tax" v={`$${Math.round(subtotal * 0.08).toLocaleString()}`} />
        </div>
        <div className="border-t border-border my-4" />
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span className="font-mono-tight">${total.toLocaleString()}</span>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, className, ...rest }: { label: string; defaultValue?: string; className?: string }) {
  return (
    <label className={cn("flex flex-col gap-1", className)}>
      <span className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">{label}</span>
      <input
        type="text"
        className="rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        {...rest}
      />
    </label>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-mono-tight font-medium">{v}</span>
    </div>
  );
}
