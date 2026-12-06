import type { PortfolioProject } from "@/lib/portfolio";

type Props = { project: PortfolioProject; compact?: boolean };

function Frame({ project, compact, children }: Props & { children: React.ReactNode }) {
  return (
    <figure
      className="overflow-hidden rounded-md border border-border bg-card shadow-lift"
      aria-label={`${project.visual.caption} for ${project.brand} (demonstration)`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-border" />
          <span className="size-2 rounded-full bg-signal" />
        </span>
        <span className="truncate font-mono text-[0.68rem] text-muted-foreground">
          {project.brand} — {project.visual.caption}
        </span>
      </div>
      <div className={compact ? "h-52 overflow-hidden p-4" : "p-5 sm:p-7"}>{children}</div>
    </figure>
  );
}

function ListVisual({ project, compact }: Props) {
  const { columns, rows } = project.visual;
  const shown = compact ? rows.slice(0, 4) : rows;
  return (
    <table className="w-full text-left text-sm">
      {columns ? (
        <thead>
          <tr className="eyebrow text-muted-foreground">
            <th className="pb-2 font-medium">{columns[0]}</th>
            <th className="pb-2 text-right font-medium">{columns[1]}</th>
          </tr>
        </thead>
      ) : null}
      <tbody>
        {shown.map(([label, tag]) => (
          <tr key={label} className="border-t border-border">
            <td className="py-2 pr-3">{label}</td>
            <td className="py-2 text-right">
              <span className="inline-block rounded-sm bg-accent px-2 py-0.5 font-mono text-xs whitespace-nowrap">
                {tag}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function TimelineVisual({ project, compact }: Props) {
  const rows = compact ? project.visual.rows.slice(0, 3) : project.visual.rows;
  return (
    <ol className="space-y-3">
      {rows.map(([when, what], i) => (
        <li key={when} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span className="flex size-7 items-center justify-center rounded-full bg-ink font-mono text-xs text-ink-foreground">
            {i + 1}
          </span>
          <div className="min-w-0 rounded-md border border-border bg-background px-3 py-2">
            <p className="eyebrow text-signal-strong">{when}</p>
            <p className="mt-0.5 text-sm">{what}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function CalendarVisual({ project, compact }: Props) {
  return (
    <div className={`grid gap-2 ${compact ? "grid-cols-4" : "grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"}`}>
      {project.visual.rows.map(([day, idea]) => (
        <div key={day} className="min-h-20 rounded-md border border-border bg-background p-2">
          <p className="eyebrow text-signal-strong">{day}</p>
          <p className="mt-1 text-xs leading-snug">{idea}</p>
        </div>
      ))}
    </div>
  );
}

function StorefrontVisual({ project }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="font-display font-bold">{project.brand}</span>
        <span className="hidden gap-3 text-muted-foreground sm:flex" aria-hidden="true">
          <span>Shop</span>
          <span>About</span>
          <span>Cart</span>
        </span>
      </div>
      <div className="rounded-sm bg-accent px-2 py-1 text-center font-mono text-[0.65rem]">
        Delivery and returns information strip
      </div>
      <div className="rounded-md bg-ink p-4 text-ink-foreground">
        <p className="font-display text-lg font-semibold">One clear message</p>
        <span className="mt-2 inline-block rounded-sm bg-signal px-2 py-1 text-xs font-semibold text-signal-foreground">
          Shop the main collection
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {project.visual.rows.map(([name, action]) => (
          <div key={name} className="rounded-md border border-border bg-background p-2">
            <div className="aspect-[4/3] rounded-sm bg-secondary" aria-hidden="true" />
            <p className="mt-2 text-xs font-semibold">{name}</p>
            <p className="text-[0.65rem] text-muted-foreground">{action}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductVisual({ project, compact }: Props) {
  const rows = compact ? project.visual.rows.slice(0, 3) : project.visual.rows;
  return (
    <div className="grid grid-cols-[2fr_3fr] gap-4">
      <div>
        <div className="aspect-square rounded-md bg-secondary" aria-hidden="true" />
        <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
          <div className="aspect-square rounded-sm bg-secondary" />
          <div className="aspect-square rounded-sm bg-secondary" />
          <div className="aspect-square rounded-sm bg-accent" />
        </div>
      </div>
      <ol className="space-y-2">
        {rows.map(([area, note], i) => (
          <li key={area} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 text-xs">
            <span className="flex size-5 items-center justify-center rounded-full bg-signal font-mono text-[0.65rem] font-semibold text-signal-foreground">
              {i + 1}
            </span>
            <span className="min-w-0">
              <span className="font-semibold">{area}</span>
              <span className="block text-muted-foreground">{note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function TilesVisual({ project }: Props) {
  const tones = ["bg-ink text-ink-foreground", "bg-signal text-signal-foreground", "bg-accent"];
  return (
    <div className="grid grid-cols-3 gap-2">
      {project.visual.rows.map(([headline, placement], i) => (
        <div
          key={placement}
          className={`flex aspect-[3/4] flex-col justify-between rounded-md p-3 ${tones[i % 3] ?? ""}`}
        >
          <p className="font-mono text-[0.6rem] leading-tight uppercase opacity-80">{placement}</p>
          <p className="font-display text-sm leading-tight font-semibold sm:text-base">
            {headline}
          </p>
        </div>
      ))}
    </div>
  );
}

export function PortfolioVisual(props: Props) {
  const kind = props.project.visual.kind;
  return (
    <Frame {...props}>
      {kind === "list" ? <ListVisual {...props} /> : null}
      {kind === "timeline" ? <TimelineVisual {...props} /> : null}
      {kind === "calendar" ? <CalendarVisual {...props} /> : null}
      {kind === "storefront" ? <StorefrontVisual {...props} /> : null}
      {kind === "product" ? <ProductVisual {...props} /> : null}
      {kind === "tiles" ? <TilesVisual {...props} /> : null}
    </Frame>
  );
}
