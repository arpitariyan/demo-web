import { createFileRoute } from "@tanstack/react-router";
import { notifications } from "@/data/catalog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account/notifications")({
  head: () => ({ meta: [{ title: "Notifications — AXON" }] }),
  component: () => (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6">Notifications</h1>
      <div className="space-y-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={cn(
              "rounded-xl border border-border p-4 flex gap-4 items-start",
              !n.read && "bg-secondary",
            )}
          >
            <div className={cn("size-2 rounded-full mt-2 shrink-0", n.read ? "bg-muted-foreground/30" : "bg-primary")} />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm">{n.title}</p>
              <p className="text-sm text-muted-foreground">{n.body}</p>
            </div>
            <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground shrink-0">
              {n.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
});
