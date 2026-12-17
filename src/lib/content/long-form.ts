/**
 * Long-form page content.
 *
 * One content shape shared by the material, guide, hazardous-location and
 * product-category templates, so supplied articles keep their full structure
 * (H2/H3/H4 hierarchy, lists, tables, callouts and CTAs) without a parallel
 * page system. Each template keeps its own hero, breadcrumbs, structured data
 * and closing sections; only the body is rendered from these blocks.
 *
 * Inline markup inside text is deliberately minimal:
 * - `[label](/path)` or `[label](https://…)` for links
 * - `**text**` for a bold lead-in
 * Anything else is rendered as plain text.
 */

export type LongFormLink = { label: string; href: string };

export type LongFormBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "h4"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; text: string }
  | { type: "cta"; links: LongFormLink[] };

export type LongFormReference = { title: string; publisher: string; href: string };

/**
 * Technical review record. Leave unset until a named, qualified reviewer has
 * approved the page; it is rendered (and emitted as WebPage.reviewedBy /
 * lastReviewed) only when present.
 */
export type LongFormReview = { reviewer: string; role?: string; reviewedOn: string };

export type LongFormContent = {
  /** `title` is used as the complete <title>, without the layout's brand suffix. */
  seo: { title: string; description: string };
  h1: string;
  /** Answer-first paragraph shown under the H1. */
  intro: string;
  /** Optional hero buttons (category landing pages). */
  heroCtas?: LongFormLink[];
  blocks: LongFormBlock[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  related: LongFormLink[];
  references: LongFormReference[];
  review?: LongFormReview;
};

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Text with inline markup removed — for meta tags and JSON-LD. */
export function plainText(text: string): string {
  return text.replace(LINK, "$1").replace(/\*\*/g, "");
}

/** In-page navigation entries, one per H2. */
export function longFormSections(content: LongFormContent): { id: string; label: string }[] {
  return content.blocks.flatMap((block) =>
    block.type === "h2" ? [{ id: block.id, label: block.text.replace(/^\d+\.\s+/, "") }] : [],
  );
}

/** Properties to merge into a WebPage node once a technical review exists. */
export function reviewJsonLd(review?: LongFormReview): Record<string, unknown> {
  if (!review) return {};
  return {
    lastReviewed: review.reviewedOn,
    reviewedBy: {
      "@type": "Person",
      name: review.reviewer,
      ...(review.role ? { jobTitle: review.role } : {}),
    },
  };
}
