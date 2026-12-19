interface StatProps {
  value: string;
  label: string;
  sublabel?: string;
}

export function Stat({ value, label, sublabel }: StatProps) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-mono text-5xl font-semibold tracking-tight text-accent sm:text-6xl">
        {value}
      </span>
      <span className="text-base font-medium text-foreground">{label}</span>
      {sublabel ? <span className="text-sm text-muted">{sublabel}</span> : null}
    </div>
  );
}
