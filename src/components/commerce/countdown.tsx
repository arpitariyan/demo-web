import { useEffect, useState } from "react";

export function Countdown({ hours = 8, label = "" }: { hours?: number; label?: string }) {
  const [time, setTime] = useState(hours * 3600);
  useEffect(() => {
    const id = setInterval(() => setTime((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(time / 3600)).padStart(2, "0");
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");
  return (
    <div className="inline-flex items-center gap-2 font-mono-tight">
      {label && <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>}
      {[h, m, s].map((v, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="bg-foreground text-background tabular-nums font-bold px-2 py-1 rounded text-sm min-w-[2ch] text-center">
            {v}
          </span>
          {i < 2 && <span className="text-muted-foreground">:</span>}
        </span>
      ))}
    </div>
  );
}
