import { createFileRoute, Link } from "@tanstack/react-router";

import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";

const TITLE = "About StoreSignal — Shopify research, audits and marketing strategy";
const DESCRIPTION =
  "StoreSignal is an independent service for Shopify merchants, focused on research, store audits, optimization and marketing strategy.";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  {
    title: "Research first",
    text: "Recommendations start with your store, your products, your audience and your competitors, not with a template.",
  },
  {
    title: "Practical and prioritised",
    text: "You receive clear next steps in order of importance, written so a Shopify store owner can act on them.",
  },
  {
    title: "Honest about evidence",
    text: "We do not promise sales results. Performance is reviewed when the required data from your store is available.",
  },
  {
    title: "Clear about samples",
    text: "Demonstration work is always labelled as a sample. Fictional brands are never presented as clients.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A clear signal for Shopify store owners"
        intro="StoreSignal is a Shopify-focused service. We review Shopify stores, research markets and products, and help merchants plan their store improvements and marketing."
      />

      <section className="container-site grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold">What StoreSignal does</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Running a Shopify store produces a lot of noise: themes, apps, channels and advice.
            StoreSignal looks at your store as a shopper would, researches what surrounds it, and
            reports back with what matters most.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            The work covers Shopify store audits, store optimization, Shopify marketing strategy,
            and store and product research.
          </p>
          <Link to="/services" className="btn btn-ink mt-6">
            See our services
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper">
        <div className="container-site py-12">
          <h2 className="text-2xl font-bold">Independent from Shopify</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            StoreSignal is an independent service that works with merchants who use Shopify. It is
            not an official Shopify partner and is not affiliated with or endorsed by Shopify.
          </p>
        </div>
      </section>

      <CtaBand
        title="Talk to StoreSignal about your store"
        text="Send a few details about your Shopify store and what you would like help with."
        primaryLabel="Request a Shopify Consultation"
      />
    </>
  );
}
