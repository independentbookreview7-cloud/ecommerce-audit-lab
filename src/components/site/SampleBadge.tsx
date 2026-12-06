export function SampleBadge({ isSample }: { isSample: boolean }) {
  return (
    <span
      className={`eyebrow inline-flex items-center rounded-sm px-2 py-1 ${
        isSample ? "bg-signal text-signal-foreground" : "bg-ink text-ink-foreground"
      }`}
    >
      {isSample ? "Sample Project" : "Client Project"}
    </span>
  );
}
