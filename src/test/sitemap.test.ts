import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { sitemapStaticPaths, sitemapPathForLocation, sitemapXML } from "@/lib/sitemap";

function fixture() {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const home = createRoute({ getParentRoute: () => root, path: "/", staticData: { sitemap: true } });
  const about = createRoute({ getParentRoute: () => root, path: "/about", staticData: { sitemap: true } });
  const project = createRoute({ getParentRoute: () => root, path: "/portfolio/$slug", staticData: { sitemap: true } });
  const privatePage = createRoute({ getParentRoute: () => root, path: "/private", staticData: { sitemap: "exclude-subtree" } });
  const child = createRoute({ getParentRoute: () => privatePage, path: "/child", staticData: { sitemap: true } });
  const xml = createRoute({ getParentRoute: () => root, path: "/sitemap.xml", staticData: { sitemap: false } });
  return createRouter({ routeTree: root.addChildren([home, about, project, privatePage.addChildren([child]), xml]) });
}

describe("public sitemap", () => {
  it("includes static public pages without private paths or parameter placeholders", () => {
    expect(sitemapStaticPaths(fixture())).toEqual(["/", "/about"]);
  });
  it("accepts a known dynamic destination but not an unmatched page", () => {
    const router = fixture();
    expect(sitemapPathForLocation(router, { pathname: "/portfolio/example", publicHref: "/portfolio/example" }, "/portfolio/$slug")).toBe("/portfolio/example");
    expect(sitemapPathForLocation(router, { pathname: "/unknown", publicHref: "/unknown" }, "/about")).toBeUndefined();
  });
  it("uses the public origin and omits invented last-modified dates", () => {
    const xml = sitemapXML("https://ecommerce-audit-lab.lovable.app", [{ path: "/" }, { path: "/about" }, { path: "/about" }]);
    expect(xml.match(/<loc>/g)).toHaveLength(2);
    expect(xml).toContain("<loc>https://ecommerce-audit-lab.lovable.app/about</loc>");
    expect(xml).not.toContain("lastmod");
  });
  it("rejects paths that could point at another site", () => {
    expect(() => sitemapXML("https://ecommerce-audit-lab.lovable.app", [{ path: "//other.example" }])).toThrow("Invalid sitemap path");
  });
});
