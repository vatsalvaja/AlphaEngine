import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  kicker,
  description,
  actions,
  className,
}: {
  title: string;
  kicker?: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6", className)}>
      <div>
        {kicker && (
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-primary mb-2">
            {kicker}
          </p>
        )}
        <h1 className="font-display text-3xl md:text-4xl tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
