import { createFileRoute } from "@tanstack/react-router";
import { useTheme } from "@/lib/store";

export const Route = createFileRoute("/account/settings")({
  head: () => ({ meta: [{ title: "Settings — AXON" }] }),
  component: () => {
    const { theme, toggle } = useTheme();
    return (
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-6">Settings</h1>
        <div className="rounded-2xl border border-border divide-y divide-border max-w-2xl">
          {[
            { label: "Theme", value: theme, action: <button onClick={toggle} className="text-sm font-bold underline">Toggle</button> },
            { label: "Email notifications", value: "Promotions, order updates", action: <span className="text-xs">On</span> },
            { label: "Two-factor auth", value: "Authenticator app", action: <span className="text-xs">Enabled</span> },
            { label: "Language", value: "English (UK)", action: <button className="text-sm font-bold underline">Change</button> },
            { label: "Currency", value: "USD ($)", action: <button className="text-sm font-bold underline">Change</button> },
          ].map((r) => (
            <div key={r.label} className="flex justify-between items-center p-5">
              <div>
                <p className="font-bold text-sm">{r.label}</p>
                <p className="text-xs text-muted-foreground capitalize">{r.value}</p>
              </div>
              {r.action}
            </div>
          ))}
        </div>
      </div>
    );
  },
});
