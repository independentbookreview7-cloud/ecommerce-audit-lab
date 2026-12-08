import { Link } from "@tanstack/react-router";

import { NAV_ITEMS } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="[&_rect:first-child]:fill-ink-foreground [&_rect:nth-child(2)]:fill-ink [&_rect:nth-child(3)]:fill-ink" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            Research, store audits, optimization and marketing strategy for Shopify merchants.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow text-ink-muted">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-signal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow text-ink-muted">Start here</p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Tell us about your Shopify store and what you would like reviewed.
          </p>
          <Link to="/contact" className="btn btn-signal mt-4">
            Request a Shopify Audit
          </Link>
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <p className="container-site py-5 text-xs leading-relaxed text-ink-muted">
          StoreSignal is an independent service. It is not affiliated with, endorsed by, or an
          official partner of Shopify. Shopify is a trademark of Shopify Inc. Portfolio items
          marked "Sample Project" are demonstrations using fictional brands, not client work.
        </p>
      </div>
    </footer>
  );
}
