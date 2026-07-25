export function PanelHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-1 h-4 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
      <div>
        <h3 className="text-base font-semibold leading-tight text-foreground">{title}</h3>
        {subtitle ? <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
    </div>
  );
}
