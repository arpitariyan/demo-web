import { ReactNode } from "react";

export function Section({
  eyebrow,
  title,
  action,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-4 md:px-6 py-12 md:py-16 ${className}`}>
      {(title || action) && (
        <div className="flex items-end justify-between mb-8 gap-4 flex-wrap">
          <div>
            {eyebrow && (
              <p className="text-[10px] font-mono-tight uppercase tracking-widest text-muted-foreground mb-1">
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
