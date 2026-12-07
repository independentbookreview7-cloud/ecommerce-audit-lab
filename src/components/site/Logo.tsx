import logoAsset from "@/assets/storesignal-logo.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src={logoAsset.url}
        alt=""
        width={44}
        height={44}
        className="size-11 shrink-0 rounded-full"
      />
      <span className="font-display text-xl font-bold tracking-tight">StoreSignal</span>
    </span>
  );
}
