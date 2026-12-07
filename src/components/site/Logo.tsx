import logoAsset from "@/assets/storesignal-badge.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={logoAsset.url}
        alt=""
        width={80}
        height={80}
        className="size-16 shrink-0 rounded-full sm:size-20"
      />
      <span className="font-display text-xl font-bold tracking-tight">StoreSignal</span>
    </span>
  );
}
