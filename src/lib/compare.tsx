import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type CompareCtx = {
  items: string[];
  count: number;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const Ctx = createContext<CompareCtx | null>(null);
const MAX = 4;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const toggle = useCallback((slug: string) => {
    setItems((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= MAX) return prev;
      return [...prev, slug];
    });
  }, []);

  const value = useMemo<CompareCtx>(
    () => ({
      items,
      count: items.length,
      has: (s) => items.includes(s),
      toggle,
      clear: () => setItems([]),
      open,
      setOpen,
    }),
    [items, open, toggle],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCompare() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCompare outside CompareProvider");
  return v;
}

type QuickViewCtx = { slug: string | null; open: (slug: string) => void; close: () => void };
const QV = createContext<QuickViewCtx | null>(null);

export function QuickViewProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const value = useMemo<QuickViewCtx>(
    () => ({ slug, open: (s) => setSlug(s), close: () => setSlug(null) }),
    [slug],
  );
  return <QV.Provider value={value}>{children}</QV.Provider>;
}

export function useQuickView() {
  const v = useContext(QV);
  if (!v) throw new Error("useQuickView outside QuickViewProvider");
  return v;
}
