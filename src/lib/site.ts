export const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Shopify Marketing", to: "/shopify-marketing" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Resources", to: "/resources" },
  { label: "Contact", to: "/contact" },
] as const;

export const CORE_SERVICES = [
  {
    id: "audit",
    title: "Shopify Store Audit",
    summary:
      "A structured review of your Shopify storefront, navigation, product pages, cart and checkout path, with a prioritised list of what to fix first.",
    points: [
      "Homepage, collection and product page review",
      "Navigation, search and product discovery",
      "Cart and checkout path walkthrough",
      "Mobile storefront experience",
      "Prioritised findings report",
    ],
    to: "/services",
  },
  {
    id: "optimization",
    title: "Shopify Store Optimization",
    summary:
      "Practical recommendations that turn audit findings into a clear improvement plan for your theme, pages and store content.",
    points: [
      "Product page structure and content",
      "Collection layout and filtering",
      "Store design and user experience",
      "Trust, shipping and returns information",
      "Step-by-step improvement plan",
    ],
    to: "/services",
  },
  {
    id: "marketing",
    title: "Shopify Marketing",
    summary:
      "Research-led marketing strategy for Shopify merchants: SEO, social media, email, paid advertising research and product promotion.",
    points: [
      "Shopify SEO and organic marketing",
      "Social media marketing strategy",
      "Email marketing recommendations",
      "Paid advertising research",
      "Product and store promotion plans",
    ],
    to: "/shopify-marketing",
  },
  {
    id: "research",
    title: "Shopify Store and Product Research",
    summary:
      "Competitor, market and product research for existing Shopify stores and for merchants planning a new one.",
    points: [
      "Competitor storefront and marketing research",
      "Target audience research",
      "Product and niche research",
      "New Shopify store planning research",
      "Clear summary of opportunities",
    ],
    to: "/services",
  },
] as const;
