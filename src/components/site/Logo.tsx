export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="7" className="fill-ink" />
        <rect x="7" y="18" width="4.5" height="7" rx="1" className="fill-ink-foreground" />
        <rect x="13.75" y="13" width="4.5" height="12" rx="1" className="fill-ink-foreground" />
        <rect x="20.5" y="7" width="4.5" height="18" rx="1" className="fill-signal" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight">StoreSignal</span>
    </span>
  );
}
