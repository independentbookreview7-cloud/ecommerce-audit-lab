import { describe, expect, it } from "vitest";

import { auditRequestSchema } from "@/lib/audit-request";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from "@/lib/portfolio";

const valid = {
  name: "Mary",
  email: "mary@example.com",
  storeUrl: "",
  service: "Shopify Store Audit",
  message: "Please review my Shopify store.",
};

describe("audit request form", () => {
  it("accepts a complete request without a store address", () => {
    expect(auditRequestSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a request with an invalid email", () => {
    expect(auditRequestSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a request with no name", () => {
    expect(auditRequestSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
  });
});

describe("portfolio", () => {
  it("has at least one project in every portfolio category", () => {
    for (const category of PORTFOLIO_CATEGORIES) {
      expect(PORTFOLIO_PROJECTS.filter((p) => p.category === category.slug).length).toBeGreaterThan(0);
    }
  });

  it("labels every fictional-brand project as a sample", () => {
    const fictional = PORTFOLIO_PROJECTS.filter((p) => /fictional/i.test(p.brandDescription));
    expect(fictional.length).toBeGreaterThan(0);
    expect(fictional.every((p) => p.isSample)).toBe(true);
  });
});
