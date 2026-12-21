import { describe, expect, it } from "vitest";
import { vsDayOne } from "./vsDayOne";
import { importDayOne, SUPPORT_EMAIL } from "./importDayOne";
import { shots } from "./shots";
import { appNode, faqNode, howToNode, pageUrl, publisherName } from "../../lib/schema";
import { footerLinks, site } from "../site";

const pages = [vsDayOne, importDayOne];

describe("Day One pages — meta", () => {
  it.each(pages)("$path keeps the title and description within SERP limits", (page) => {
    expect(page.meta.title.length).toBeLessThanOrEqual(60);
    expect(page.meta.description.length).toBeLessThanOrEqual(155);
  });

  it("canonicals resolve on the site origin", () => {
    expect(pageUrl(vsDayOne.path)).toBe(`${site.url}/vs/day-one`);
    expect(pageUrl(importDayOne.path)).toBe(`${site.url}/import/day-one`);
  });

  it("both pages are linked from the footer", () => {
    const hrefs = footerLinks.map((l) => l.href);
    expect(hrefs).toContain("/vs/day-one");
    expect(hrefs).toContain("/import/day-one");
  });
});

describe("Day One pages — copy hygiene", () => {
  const all = JSON.stringify(pages);

  it("carries no unresolved draft markers", () => {
    expect(all).not.toMatch(/PHIL TO CONFIRM|\[SHOT|\[DEMO|TODO/);
  });

  it("credits the publisher without a legal suffix", () => {
    expect(all).toContain(publisherName);
    expect(all).not.toMatch(/\bLLC\b/);
  });

  it("uses the real support address", () => {
    expect(importDayOne.trouble.stuck).toContain(`mailto:${SUPPORT_EMAIL}`);
  });

  it("keeps the honest sections", () => {
    expect(vsDayOne.stayWithDayOne.items.length).toBeGreaterThan(0);
    expect(vsDayOne.faqs.find((f) => f.q.includes("end-to-end"))?.a).toMatch(/^No\./);
  });
});

describe("Day One pages — structured data", () => {
  it("FAQPage mirrors the visible FAQ, as plain text", () => {
    for (const page of pages) {
      const node = faqNode(page.path, page.faqs);
      expect(node["@id"]).toBe(`${site.url}${page.path}#faq`);
      expect(node.mainEntity.map((q) => q.name)).toEqual(page.faqs.map((f) => f.q));
      for (const q of node.mainEntity) {
        expect(q.acceptedAnswer.text).not.toMatch(/<[^>]+>/);
      }
    }
  });

  it("SoftwareApplication names the publisher and the web/Mac offers", () => {
    const app = appNode(vsDayOne.schemaDescription);
    expect(app.publisher.name).toBe(publisherName);
    expect(app.offers.map((o) => o.price)).toEqual(["64.00", "7.00"]);
  });

  it("HowTo numbers its steps from 1", () => {
    const howTo = howToNode(importDayOne.path, importDayOne.howTo.name, importDayOne.howTo.steps);
    expect(howTo.step.map((s) => s.position)).toEqual([1, 2, 3, 4]);
  });
});

describe("screenshot slots", () => {
  it("every slot has alt text and a caption", () => {
    for (const shot of Object.values(shots)) {
      expect(shot.alt.length).toBeGreaterThan(20);
      expect(shot.caption.length).toBeGreaterThan(10);
    }
  });
});
