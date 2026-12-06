// Portfolio content. To add a real client project later, add an entry with
// `isSample: false`; everything fictional must keep `isSample: true` so the site labels it.

export const PORTFOLIO_CATEGORIES = [
  { slug: "audits", label: "Shopify Store Audits" },
  { slug: "optimization", label: "Shopify Store Optimization" },
  { slug: "design-ux", label: "Shopify Store Design and User Experience" },
  { slug: "product-pages", label: "Shopify Product Page Improvements" },
  { slug: "seo", label: "Shopify SEO" },
  { slug: "marketing", label: "Shopify Marketing Campaigns" },
  { slug: "competitor-research", label: "Shopify Competitor and Market Research" },
  { slug: "new-store-research", label: "New Shopify Store Research" },
] as const;

export type PortfolioCategorySlug = (typeof PORTFOLIO_CATEGORIES)[number]["slug"];

export type VisualKind = "list" | "timeline" | "calendar" | "storefront" | "product" | "tiles";

export type PortfolioProject = {
  slug: string;
  title: string;
  category: PortfolioCategorySlug;
  /** Brand the work is about. Fictional when isSample is true. */
  brand: string;
  brandDescription: string;
  isSample: boolean;
  /** Shown in the Shopify Marketing page's demonstrations. */
  isMarketingDemo: boolean;
  summary: string;
  overview: string;
  challenge: string;
  work: string[];
  recommendations: string[];
  visual: {
    kind: VisualKind;
    caption: string;
    columns?: [string, string];
    rows: [string, string][];
  };
};

export function categoryLabel(slug: PortfolioCategorySlug): string {
  return PORTFOLIO_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "fernhollow-tea-store-audit",
    title: "Full Shopify store audit for a loose-leaf tea store",
    category: "audits",
    brand: "Fernhollow Tea Co.",
    brandDescription: "Fictional loose-leaf tea brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration audit covering the storefront, product discovery, product pages and the path to checkout.",
    overview:
      "This demonstration shows how StoreSignal structures a Shopify store audit: what is reviewed, how findings are recorded, and how they are prioritised for the merchant.",
    challenge:
      "The fictional store has a wide tea range but visitors have to work hard to find the right product. Collections overlap, product pages are thin, and shipping information only appears late in the cart.",
    work: [
      "Walked through the storefront on mobile and desktop as a first-time visitor",
      "Reviewed navigation, collections, search and filtering",
      "Checked product pages for content, imagery, variants and trust information",
      "Followed the cart and checkout path and noted every point of friction",
      "Reviewed basic on-page SEO elements across key templates",
    ],
    recommendations: [
      "Regroup collections around how shoppers choose tea (type, caffeine level, occasion)",
      "Add brewing guidance, ingredients and tasting notes to every product page",
      "Show shipping costs and delivery times before the cart",
      "Simplify the main menu to the collections shoppers use most",
      "Fix missing meta descriptions and image alt text on key pages",
    ],
    visual: {
      kind: "list",
      caption: "Sample audit findings summary",
      columns: ["Area reviewed", "Priority"],
      rows: [
        ["Navigation and collections", "High"],
        ["Product page content", "High"],
        ["Shipping information", "High"],
        ["Mobile storefront layout", "Medium"],
        ["On-page SEO basics", "Medium"],
        ["Footer and policy pages", "Low"],
      ],
    },
  },
  {
    slug: "northpine-store-optimization-plan",
    title: "Store optimization plan for an outdoor gear store",
    category: "optimization",
    brand: "Northpine Outfitters",
    brandDescription: "Fictional outdoor gear brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration plan that turns audit findings into ordered, practical improvements for a Shopify store.",
    overview:
      "This demonstration shows how StoreSignal turns a list of findings into an optimization plan a Shopify merchant can follow, starting with the changes that take the least effort.",
    challenge:
      "The fictional store has a long list of known issues but no order to tackle them in. The merchant has limited time and needs to know what to change first and what can wait.",
    work: [
      "Grouped findings by storefront area: homepage, collections, product pages, cart",
      "Estimated the effort for each change within the store's existing Shopify theme",
      "Separated content changes from changes that need theme or app work",
      "Drafted a phased plan with a clear first step",
    ],
    recommendations: [
      "Phase 1: rewrite collection descriptions and tidy the main menu",
      "Phase 1: add size guides and care information to product pages",
      "Phase 2: restructure the homepage around best-fit collections",
      "Phase 2: add collection filters for size, activity and season",
      "Phase 3: review apps and remove those no longer in use",
    ],
    visual: {
      kind: "list",
      caption: "Sample optimization plan",
      columns: ["Improvement", "Phase"],
      rows: [
        ["Tidy main menu", "Phase 1"],
        ["Collection descriptions", "Phase 1"],
        ["Size guides on product pages", "Phase 1"],
        ["Homepage restructure", "Phase 2"],
        ["Collection filters", "Phase 2"],
        ["App review", "Phase 3"],
      ],
    },
  },
  {
    slug: "lumen-loom-storefront-design",
    title: "Storefront design and user experience review for a home textiles store",
    category: "design-ux",
    brand: "Lumen & Loom",
    brandDescription: "Fictional home textiles brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration storefront layout showing how a Shopify homepage can guide visitors toward the right collection.",
    overview:
      "This demonstration shows a recommended homepage structure for a Shopify store, with the reasoning behind each section.",
    challenge:
      "The fictional store's homepage is a long scroll of banners with no clear starting point. Visitors cannot tell what the store is known for or where to begin.",
    work: [
      "Mapped the main reasons visitors come to the store",
      "Reviewed the homepage, header and collection templates",
      "Sketched a simpler homepage layout using standard Shopify theme sections",
      "Checked the layout against mobile screen sizes",
    ],
    recommendations: [
      "Lead with one clear message and one primary collection link",
      "Follow with three collection tiles that match how shoppers browse",
      "Move delivery and returns information into a visible strip under the header",
      "Reduce the header menu to five top-level items",
      "Use consistent image proportions across collection tiles",
    ],
    visual: {
      kind: "storefront",
      caption: "Sample storefront layout mockup",
      rows: [
        ["Bedding", "Shop the collection"],
        ["Throws", "Shop the collection"],
        ["Table linen", "Shop the collection"],
      ],
    },
  },
  {
    slug: "kettle-clay-product-page",
    title: "Product page improvements for a handmade ceramics store",
    category: "product-pages",
    brand: "Kettle & Clay",
    brandDescription: "Fictional handmade ceramics brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration product page with annotated recommendations for content, imagery and buying information.",
    overview:
      "This demonstration shows how StoreSignal reviews a single Shopify product page and marks up the changes it would recommend.",
    challenge:
      "The fictional store's product pages show one photo and a single line of text. Shoppers cannot judge size, finish or care requirements before buying.",
    work: [
      "Reviewed the product page template section by section",
      "Listed the questions a shopper needs answered before buying",
      "Compared the page against those questions",
      "Marked up a recommended page structure",
    ],
    recommendations: [
      "Add photos showing scale, glaze detail and the item in use",
      "Lead the description with what the item is for, then size and care",
      "Show dimensions and capacity in a short specification list",
      "Place delivery and returns information beside the add-to-cart button",
      "Link to matching items from the same collection",
    ],
    visual: {
      kind: "product",
      caption: "Sample annotated product page",
      rows: [
        ["Gallery", "Add scale and in-use photos"],
        ["Description", "Lead with use, then size and care"],
        ["Specifications", "Dimensions and capacity list"],
        ["Buy box", "Delivery and returns beside the button"],
      ],
    },
  },
  {
    slug: "solstice-seo-keyword-research",
    title: "Shopify SEO keyword research report for a skincare store",
    category: "seo",
    brand: "Solstice Skincare",
    brandDescription: "Fictional skincare brand",
    isSample: true,
    isMarketingDemo: true,
    summary:
      "A demonstration keyword research report mapping search themes to Shopify product and collection pages.",
    overview:
      "This demonstration shows the format of a StoreSignal keyword research report: search themes grouped by intent and matched to the Shopify page that should target them. Search volumes are left out because this is not based on a real store's data.",
    challenge:
      "The fictional store's collection and product pages all use similar titles, so no page clearly targets a specific search. Product names are brand-led and do not describe what the product is.",
    work: [
      "Listed the store's products and collections",
      "Researched how shoppers describe these products when searching",
      "Grouped search themes by intent: browsing, comparing, ready to buy",
      "Mapped each theme to one product, collection or content page",
      "Drafted meta title and description patterns for each page type",
    ],
    recommendations: [
      "Give each collection one clear search theme and reflect it in the title and description",
      "Add descriptive product types to product titles alongside the brand name",
      "Write unique meta titles and descriptions for the main collections first",
      "Add descriptive alt text to product images",
      "Link related collections to each other from collection descriptions",
    ],
    visual: {
      kind: "list",
      caption: "Sample keyword-to-page map",
      columns: ["Search theme", "Target page"],
      rows: [
        ["Moisturiser for dry skin", "Collection"],
        ["Fragrance-free face cream", "Product"],
        ["Morning skincare routine", "Guide"],
        ["Vitamin C serum", "Product"],
        ["Skincare gift set", "Collection"],
        ["How to layer serums", "Guide"],
      ],
    },
  },
  {
    slug: "pawprint-product-promotion-campaign",
    title: "Product promotion campaign plan for a pet treats store",
    category: "marketing",
    brand: "Pawprint Pantry",
    brandDescription: "Fictional pet treats brand",
    isSample: true,
    isMarketingDemo: true,
    summary:
      "A demonstration promotion campaign plan with a single offer, a clear message and coordinated channels.",
    overview:
      "This demonstration shows how StoreSignal plans a Shopify product promotion: one product, one offer, and the same message carried across the storefront, email and social media.",
    challenge:
      "The fictional store wants to promote a new treat range but past promotions used different messages on every channel, so shoppers saw no consistent offer.",
    work: [
      "Chose the product range and defined who the promotion is for",
      "Wrote one core message and one offer",
      "Planned how the message appears on the storefront, in email and on social media",
      "Drafted graphic concepts for each placement",
    ],
    recommendations: [
      "Feature the offer in a homepage section and on the collection page",
      "Send a short email series: announcement, reminder, last chance",
      "Use the same product imagery across every channel",
      "Set clear start and end dates and show them on the storefront",
      "Review results afterwards when the store's own data is available",
    ],
    visual: {
      kind: "tiles",
      caption: "Sample campaign graphics",
      rows: [
        ["New: Oat & Apple Bites", "Storefront banner"],
        ["Try the new range", "Email header"],
        ["Tail-wagging approved", "Instagram post"],
      ],
    },
  },
  {
    slug: "tidewater-instagram-content-calendar",
    title: "Instagram content calendar for a candle store",
    category: "marketing",
    brand: "Tidewater Candle Co.",
    brandDescription: "Fictional candle brand",
    isSample: true,
    isMarketingDemo: true,
    summary:
      "A demonstration one-week Instagram content calendar designed to send visitors to the Shopify storefront.",
    overview:
      "This demonstration shows a simple weekly Instagram plan for a Shopify store, with each post given a purpose and a link back to the storefront.",
    challenge:
      "The fictional store posts product photos irregularly with no plan, and posts rarely point shoppers toward a specific product or collection.",
    work: [
      "Defined three content themes: product, process and customer use",
      "Planned one week of posts with a mix of formats",
      "Gave each post a purpose and a storefront destination",
      "Suggested a repeatable weekly rhythm",
    ],
    recommendations: [
      "Post on a fixed weekly rhythm the merchant can keep up",
      "Alternate product posts with behind-the-scenes content",
      "Link every product post to a specific product or collection",
      "Reuse the best-performing ideas once the store has its own data",
      "Keep captions short with one clear next step",
    ],
    visual: {
      kind: "calendar",
      caption: "Sample one-week content calendar",
      rows: [
        ["Mon", "New scent reveal"],
        ["Tue", "Pouring process reel"],
        ["Wed", "Scent notes carousel"],
        ["Thu", "Rest day"],
        ["Fri", "Weekend set-up idea"],
        ["Sat", "Customer shelf photo"],
        ["Sun", "Collection link story"],
      ],
    },
  },
  {
    slug: "marlow-abandoned-cart-email-sequence",
    title: "Abandoned-cart email sequence for a stationery store",
    category: "marketing",
    brand: "Marlow Stationery",
    brandDescription: "Fictional stationery brand",
    isSample: true,
    isMarketingDemo: true,
    summary:
      "A demonstration three-email abandoned-cart sequence with timing, purpose and subject line ideas.",
    overview:
      "This demonstration shows how StoreSignal outlines an abandoned-cart email sequence for a Shopify store: when each email is sent, what it is for and what it says.",
    challenge:
      "The fictional store sends one generic abandoned-cart email. It does not show the product, answer common questions or follow up.",
    work: [
      "Reviewed the existing abandoned-cart email",
      "Listed the usual reasons shoppers leave a cart",
      "Planned three emails, each with one purpose",
      "Drafted subject lines and content outlines",
    ],
    recommendations: [
      "Email 1: a simple reminder showing the items left in the cart",
      "Email 2: answer common questions about delivery and returns",
      "Email 3: a final reminder, with an offer only if the merchant chooses",
      "Keep each email short with one button back to the cart",
      "Adjust timing once the store has its own results to review",
    ],
    visual: {
      kind: "timeline",
      caption: "Sample email sequence",
      rows: [
        ["After 1 hour", "You left something behind"],
        ["After 1 day", "Questions about delivery or returns?"],
        ["After 3 days", "Your cart is still saved"],
      ],
    },
  },
  {
    slug: "brightside-product-launch-strategy",
    title: "Product launch strategy for a reusable bottle store",
    category: "marketing",
    brand: "Brightside Bottle Co.",
    brandDescription: "Fictional reusable bottle brand",
    isSample: true,
    isMarketingDemo: true,
    summary:
      "A demonstration launch strategy covering positioning, pre-launch, launch week and follow-up.",
    overview:
      "This demonstration shows how StoreSignal structures a Shopify product launch strategy from positioning through to the weeks after launch.",
    challenge:
      "The fictional store is adding an insulated bottle to its range and has no plan beyond publishing the product page.",
    work: [
      "Defined who the product is for and how it differs from the existing range",
      "Researched how similar products are presented by other stores",
      "Planned four launch phases with activities for each",
      "Listed the storefront, email and social media pieces needed",
    ],
    recommendations: [
      "Prepare the product page, photography and collection placement first",
      "Tell existing customers before launch with a short email",
      "Feature the product on the homepage during launch week",
      "Follow up with content showing the product in use",
      "Review what worked when the store's data is available",
    ],
    visual: {
      kind: "timeline",
      caption: "Sample launch phases",
      rows: [
        ["Prepare", "Positioning, product page, photography"],
        ["Pre-launch", "Email existing customers, teaser posts"],
        ["Launch week", "Homepage feature, launch email, social posts"],
        ["Follow-up", "In-use content, review and next steps"],
      ],
    },
  },
  {
    slug: "juniper-kids-competitor-research",
    title: "Competitor and market research for a children's clothing store",
    category: "competitor-research",
    brand: "Juniper Kids",
    brandDescription: "Fictional children's clothing brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration competitor research summary comparing storefronts, product ranges and marketing approaches.",
    overview:
      "This demonstration shows the format of a StoreSignal competitor and market research summary for a Shopify store. The comparison areas are real; the stores compared are invented.",
    challenge:
      "The fictional store wants to understand how similar stores present themselves and where it could stand apart.",
    work: [
      "Selected comparable stores by product type and price range",
      "Compared homepages, collections and product pages",
      "Reviewed public marketing: social media, email sign-up offers, promotions",
      "Summarised patterns and gaps",
    ],
    recommendations: [
      "Make the store's main point of difference visible on the homepage",
      "Match the product information competitors provide as a minimum",
      "Consider a sizing guide, which comparable stores commonly offer",
      "Choose one social channel to focus on rather than several",
      "Repeat the research periodically as the market changes",
    ],
    visual: {
      kind: "list",
      caption: "Sample comparison areas",
      columns: ["Comparison area", "What is recorded"],
      rows: [
        ["Product range", "Breadth and focus"],
        ["Price positioning", "Range and offers"],
        ["Product pages", "Content depth"],
        ["Delivery and returns", "Clarity"],
        ["Social media", "Channels used"],
        ["Email sign-up", "Offer shown"],
      ],
    },
  },
  {
    slug: "hearth-grain-new-store-research",
    title: "New Shopify store research for a baking kit idea",
    category: "new-store-research",
    brand: "Hearth & Grain",
    brandDescription: "Fictional baking kit brand",
    isSample: true,
    isMarketingDemo: false,
    summary:
      "A demonstration research summary for a merchant planning a new Shopify store.",
    overview:
      "This demonstration shows how StoreSignal researches a new Shopify store idea before the merchant builds it: audience, comparable stores, product range and store structure.",
    challenge:
      "The fictional merchant has a product idea but is unsure who it is for, what to launch with and how to organise the store.",
    work: [
      "Described the likely audience and why they would buy",
      "Reviewed how comparable stores present similar products",
      "Outlined a starting product range",
      "Proposed a simple store structure: collections, key pages and navigation",
    ],
    recommendations: [
      "Launch with a small, focused range rather than a full catalogue",
      "Organise collections by skill level and occasion",
      "Prepare product pages with clear contents lists and instructions",
      "Set up shipping, returns and contact pages before launch",
      "Plan a simple launch announcement for email and social media",
    ],
    visual: {
      kind: "list",
      caption: "Sample new store research outline",
      columns: ["Research area", "Output"],
      rows: [
        ["Target audience", "Audience summary"],
        ["Comparable stores", "Comparison notes"],
        ["Starting range", "Product shortlist"],
        ["Store structure", "Collection map"],
        ["Key pages", "Page checklist"],
        ["Launch", "Announcement outline"],
      ],
    },
  },
];

export function getProject(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
}
