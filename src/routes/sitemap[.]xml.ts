import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

const BASE_URL = "https://ecommerce-audit-lab.lovable.app";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const routeId = "/portfolio/$slug";
        if (isSitemapRouteIncluded(router.routesById[routeId])) {
          // These public demonstrations explain the service in detail; retain all sample labels.
          for (const project of PORTFOLIO_PROJECTS) {
            const location = router.buildLocation({
              to: "/portfolio/$slug", params: { slug: project.slug }, search: () => ({}), hash: "",
            });
            const path = sitemapPathForLocation(router, location, routeId);
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response("No pages are included in this sitemap. Check route decisions and ancestor exclusions.", {
            status: 404, headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
