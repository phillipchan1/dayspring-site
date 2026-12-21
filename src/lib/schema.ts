/**
 * Site-wide JSON-LD. Kept as plain objects so Organization /
 * SoftwareApplication `sameAs` can be asserted without rendering a page.
 */
import { sameAs, site } from "../content/site";

export const publisherName = "Made for Greatness Labs";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    sameAs,
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    url: site.url,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "macOS",
    sameAs,
  };
}

/** An absolute URL on the canonical origin, e.g. `pageUrl("/vs/day-one")`. */
export function pageUrl(path: string) {
  return new URL(path, site.url).href;
}

export interface FaqItem {
  q: string;
  /** May carry inline HTML; stripped for the schema text. */
  a: string;
}

const stripTags = (s: string) => s.replace(/<[^>]+>/g, "");

/**
 * The SoftwareApplication node for long-form marketing pages. One `@id` for
 * the app across pages, so crawlers merge them into a single entity.
 */
export function appNode(description: string) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${pageUrl("/")}#app`,
    name: "Dayspring Journal",
    url: pageUrl("/"),
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, iPadOS, macOS, Web",
    description,
    publisher: { "@type": "Organization", name: publisherName },
    offers: [
      { "@type": "Offer", name: "Annual (web and Mac)", price: "64.00", priceCurrency: "USD" },
      { "@type": "Offer", name: "Monthly (web and Mac)", price: "7.00", priceCurrency: "USD" },
    ],
    sameAs,
  };
}

export function faqNode(path: string, faqs: readonly FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: stripTags(f.q),
      acceptedAnswer: { "@type": "Answer", text: stripTags(f.a) },
    })),
  };
}

export interface HowToStep {
  name: string;
  text: string;
}

export function howToNode(path: string, name: string, steps: readonly HowToStep[]) {
  return {
    "@type": "HowTo",
    "@id": `${pageUrl(path)}#howto`,
    name,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

export type JsonLdNode = { "@type": string; [key: string]: unknown };
export type JsonLdGraph = { "@context": string; "@graph": JsonLdNode[] };

export function graph(...nodes: JsonLdNode[]): JsonLdGraph {
  return { "@context": "https://schema.org", "@graph": nodes };
}
