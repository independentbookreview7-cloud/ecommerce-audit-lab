import { Link } from "@tanstack/react-router";

export function CtaBand({
  title,
  text,
  primaryLabel,
}: {
  title: string;
  text: string;
  primaryLabel: string;
}) {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="container-site flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">{title}</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{text}</p>
        </div>
        <Link to="/contact" className="btn btn-signal shrink-0 px-7 py-4 text-base">
          {primaryLabel}
        </Link>
      </div>
    </section>
  );
}
