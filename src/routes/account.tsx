import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Bell, Coins, Heart, History, LogOut, MapPin, Package, Settings, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { to: "/account/profile", label: "Profile", icon: User },
  { to: "/account/orders", label: "My Orders", icon: Package },
  { to: "/wishlist", label: "Wishlist", icon: Heart },
  { to: "/account/addresses", label: "Addresses", icon: MapPin },
  { to: "/account/notifications", label: "Notifications", icon: Bell },
  { to: "/account/coupons", label: "Coupons", icon: Sparkles },
  { to: "/account/rewards", label: "Rewards", icon: Coins },
  { to: "/account/recently-viewed", label: "Recently viewed", icon: History },
  { to: "/account/settings", label: "Settings", icon: Settings },
] as const;

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [{ title: "Your account — AXON" }],
  }),
  component: AccountLayout,
});

function AccountLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
      <aside>
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
          <div className="size-12 rounded-full bg-foreground text-background flex items-center justify-center font-bold">
            AC
          </div>
          <div>
            <p className="font-bold">Alex Carter</p>
            <p className="text-[11px] font-mono-tight uppercase tracking-widest text-muted-foreground">
              Member · Gold
            </p>
          </div>
        </div>
        <nav className="flex flex-col gap-0.5">
          {links.map((l) => {
            const active = path === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium",
                  active ? "bg-foreground text-background" : "hover:bg-secondary",
                )}
              >
                <l.icon className="size-4" />
                {l.label}
              </Link>
            );
          })}
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-secondary mt-2">
            <LogOut className="size-4" />
            Log out
          </button>
        </nav>
      </aside>
      <div>
        <Outlet />
      </div>
    </div>
  );
}
