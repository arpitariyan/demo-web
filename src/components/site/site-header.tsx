import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, MapPin, Moon, Search, ShoppingBag, Sun, User, X } from "lucide-react";
import { useState } from "react";
import { categories } from "@/data/catalog";
import { useCart, useTheme, useWishlist } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const cart = useCart();
  const wish = useWishlist();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      <div className="bg-foreground text-background py-2 px-4 text-center text-[11px] font-mono-tight tracking-wider uppercase">
        Flash Sale · 40% off technical gear — <span className="text-accent">08:24:12</span> remaining
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-3 sm:gap-4 sm:px-4 md:gap-6 md:px-6">
          <button
            className="lg:hidden -ml-1 shrink-0 p-2 text-foreground"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
          </button>

          <Link to="/" className="text-lg sm:text-xl font-bold tracking-tighter shrink-0">
            AXON<span className="text-primary">.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-5 text-sm font-medium min-w-0">
            {categories.slice(0, 4).map((c) => (
              <Link
                key={c.slug}
                to="/category/$slug"
                params={{ slug: c.slug }}
                className={cn(
                  "whitespace-nowrap text-muted-foreground hover:text-primary transition-colors",
                  path === `/category/${c.slug}` && "text-foreground",
                )}
              >
                {c.name}
              </Link>
            ))}
            <Link to="/deals" className="text-accent hover:opacity-80 transition-opacity font-semibold whitespace-nowrap">
              Deals
            </Link>
          </div>

          {/* Desktop search */}
          <div className="hidden md:block flex-1 min-w-0 mx-2 md:mx-4 max-w-xl">
            <div className="relative">
              <Search className="absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search inventory…"
                onFocus={() => setSearching(true)}
                onBlur={() => setTimeout(() => setSearching(false), 150)}
                className="w-full rounded-full bg-secondary border-0 py-2 pl-10 pr-4 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
              />
              {searching && (
                <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-popover shadow-2xl p-3 text-sm z-50">
                  <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-2">
                    Popular
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Mechanical keyboard", "Noise-cancelling", "Z9 Mirrorless", "4K Monitor", "Smart watch"].map(
                      (s) => (
                        <Link
                          key={s}
                          to="/search"
                          search={{ q: s }}
                          className="text-xs px-3 py-1 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {s}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Spacer for mobile so action group sits at the right */}
          <div className="flex-1 md:hidden" />

          <div className="hidden xl:flex flex-col text-right text-[10px] font-mono-tight uppercase text-muted-foreground leading-tight shrink-0">
            <span className="flex items-center gap-1 justify-end">
              <MapPin className="size-3" /> Ship to
            </span>
            <span className="text-foreground font-bold tracking-wide">London, UK</span>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1 md:gap-2 shrink-0">
            <button
              aria-label="Toggle theme"
              onClick={toggle}
              className="size-9 sm:size-10 rounded-full hover:bg-secondary flex items-center justify-center transition-colors"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
            <Link
              to="/account/profile"
              className="size-10 rounded-full hover:bg-secondary hidden sm:flex items-center justify-center transition-colors"
              aria-label="Account"
            >
              <User className="size-4" />
            </Link>
            <Link
              to="/wishlist"
              className="size-9 sm:size-10 rounded-full hover:bg-secondary hidden sm:flex items-center justify-center transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="size-4" />
              {wish.count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wish.count}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="size-9 sm:size-10 rounded-full bg-secondary hover:bg-foreground hover:text-background flex items-center justify-center transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="size-4" />
              {cart.count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.count}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* Mobile search row */}
        <div className="md:hidden px-3 pb-3">
          <div className="relative">
            <Search className="absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search inventory…"
              onFocus={() => setSearching(true)}
              onBlur={() => setTimeout(() => setSearching(false), 150)}
              className="w-full rounded-full bg-secondary border-0 py-2 pl-10 pr-4 text-sm placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
            />
          </div>
        </div>
      </header>


      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-[82%] max-w-sm bg-background p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <Link to="/" onClick={() => setOpen(false)} className="text-xl font-bold tracking-tighter">
                AXON<span className="text-primary">.</span>
              </Link>
              <button onClick={() => setOpen(false)} className="p-2" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-3">
              Browse
            </p>
            <div className="flex flex-col">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-border text-sm font-medium"
                >
                  {c.name}
                </Link>
              ))}
            </div>
            <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mt-6 mb-3">
              Account
            </p>
            <div className="flex flex-col">
              {[
                { to: "/account/profile", label: "Profile" },
                { to: "/account/orders", label: "My Orders" },
                { to: "/wishlist", label: "Wishlist" },
                { to: "/account/addresses", label: "Addresses" },
                { to: "/help", label: "Help Center" },
              ].map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-border text-sm font-medium"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
