import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartItem = { slug: string; qty: number; color?: string; size?: string };

type CartCtx = {
  items: CartItem[];
  count: number;
  add: (slug: string, qty?: number, opts?: { color?: string; size?: string }) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
};

const Cart = createContext<CartCtx | null>(null);

type WishCtx = {
  items: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  count: number;
};
const Wish = createContext<WishCtx | null>(null);

type RecentCtx = {
  items: string[];
  push: (slug: string) => void;
};
const Recent = createContext<RecentCtx | null>(null);

type ThemeCtx = { theme: "light" | "dark"; toggle: () => void };
const Theme = createContext<ThemeCtx | null>(null);

function usePersistent<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(key) : null;
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    try {
      if (typeof window !== "undefined") window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue] as const;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = usePersistent<CartItem[]>("axon.cart", []);
  const [wish, setWish] = usePersistent<string[]>("axon.wish", []);
  const [recent, setRecent] = usePersistent<string[]>("axon.recent", []);
  const [theme, setTheme] = usePersistent<"light" | "dark">("axon.theme", "light");

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const add: CartCtx["add"] = useCallback(
    (slug, qty = 1, opts) => {
      setItems((prev) => {
        const i = prev.findIndex((x) => x.slug === slug && x.color === opts?.color && x.size === opts?.size);
        if (i >= 0) {
          const next = [...prev];
          next[i] = { ...next[i], qty: next[i].qty + qty };
          return next;
        }
        return [...prev, { slug, qty, color: opts?.color, size: opts?.size }];
      });
    },
    [setItems],
  );
  const remove: CartCtx["remove"] = useCallback((slug) => setItems((p) => p.filter((x) => x.slug !== slug)), [setItems]);
  const setQty: CartCtx["setQty"] = useCallback(
    (slug, qty) => setItems((p) => p.map((x) => (x.slug === slug ? { ...x, qty: Math.max(1, qty) } : x))),
    [setItems],
  );
  const clear = useCallback(() => setItems([]), [setItems]);

  const cartValue = useMemo<CartCtx>(
    () => ({ items, count: items.reduce((a, b) => a + b.qty, 0), add, remove, setQty, clear }),
    [items, add, remove, setQty, clear],
  );

  const wishValue = useMemo<WishCtx>(
    () => ({
      items: wish,
      count: wish.length,
      has: (s) => wish.includes(s),
      toggle: (s) => setWish((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s])),
    }),
    [wish, setWish],
  );

  const recentValue = useMemo<RecentCtx>(
    () => ({
      items: recent,
      push: (s) => setRecent((p) => [s, ...p.filter((x) => x !== s)].slice(0, 12)),
    }),
    [recent, setRecent],
  );

  const themeValue = useMemo<ThemeCtx>(
    () => ({ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }),
    [theme, setTheme],
  );

  return (
    <Theme.Provider value={themeValue}>
      <Cart.Provider value={cartValue}>
        <Wish.Provider value={wishValue}>
          <Recent.Provider value={recentValue}>{children}</Recent.Provider>
        </Wish.Provider>
      </Cart.Provider>
    </Theme.Provider>
  );
}

export function useCart() {
  const v = useContext(Cart);
  if (!v) throw new Error("useCart outside StoreProvider");
  return v;
}
export function useWishlist() {
  const v = useContext(Wish);
  if (!v) throw new Error("useWishlist outside StoreProvider");
  return v;
}
export function useRecent() {
  const v = useContext(Recent);
  if (!v) throw new Error("useRecent outside StoreProvider");
  return v;
}
export function useTheme() {
  const v = useContext(Theme);
  if (!v) throw new Error("useTheme outside StoreProvider");
  return v;
}
