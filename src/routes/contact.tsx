import { createFileRoute } from "@tanstack/react-router";

import { AuditRequestForm } from "@/components/site/AuditRequestForm";
import { PageHero } from "@/components/site/PageHero";

const TITLE = "Contact StoreSignal — Request a Shopify Audit or Consultation";
const DESCRIPTION =
  "Request a Shopify store audit or consultation from StoreSignal. Tell us about your Shopify store and what you would like help with.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

const STEPS = [
  "Send your store details and what you would like help with.",
  "We read your request and look at your Shopify storefront.",
  "We reply by email with questions or a suggested starting point.",
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your Shopify store"
        intro="Use the form to request a Shopify store audit, a consultation, or to discuss a project."
      />
      <section className="container-site grid gap-12 py-14 lg:grid-cols-[1.4fr_1fr]">
        <AuditRequestForm />
        <aside>
          <h2 className="text-2xl font-bold">What happens next</h2>
          <ol className="mt-5">
            {STEPS.map((step, i) => (
              <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border py-4">
                <span className="font-display text-2xl font-bold text-signal-strong">{i + 1}</span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-md bg-paper p-4 text-sm leading-relaxed text-muted-foreground">
            Your details are used only to respond to your request. Advertising budgets and platform
            fees are always separate from StoreSignal service fees.
          </p>
        </aside>
      </section>
    </>
  );
}
