import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { InThisPage } from "@/components/in-this-page";
import {
  ArticleBody,
  LongFormReferences,
  LongFormReviewNote,
} from "@/components/long-form/article-body";
import { RichText } from "@/components/long-form/rich-text";
import { Container } from "@/components/ui/container";
import {
  type LongFormContent,
  type LongFormLink,
  longFormSections,
  plainText,
} from "@/lib/content/long-form";

/**
 * Shared long-form sections for the guide, hazardous-location and product
 * category templates. Each template keeps its own hero and structured data;
 * these render the article body and the closing FAQ / related / references.
 */

export function LongFormBodySection({
  content,
  extraNav = [],
  children,
}: {
  content: LongFormContent;
  /** Additional in-page anchors rendered by `children`. */
  extraNav?: { id: string; label: string }[];
  children?: ReactNode;
}) {
  const sections = [
    ...longFormSections(content),
    ...extraNav,
    ...(content.faqs.length ? [{ id: "faqs", label: "FAQs" }] : []),
    ...(content.references.length ? [{ id: "references", label: "References" }] : []),
  ];
  return (
    <section className="border-t border-white/10 bg-graphite-950 py-12 lg:py-16">
      <Container className="lg:grid lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-8">
        <InThisPage sections={sections} />
        <div className="min-w-0 space-y-14">
          <ArticleBody blocks={content.blocks} />
          {children}
        </div>
      </Container>
    </section>
  );
}

export function LongFormFaqSection({ content }: { content: LongFormContent }) {
  if (!content.faqs.length) return null;
  return (
    <section id="faqs" className="scroll-mt-24 border-t border-white/10 bg-graphite-950 py-12 lg:py-14">
      <Container>
        <h2 className="font-display text-[20px] font-extrabold uppercase text-white">{content.faqHeading}</h2>
        <dl className="mt-6 max-w-3xl space-y-3">
          {content.faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <dt className="font-display text-[15px] font-extrabold text-white">{faq.question}</dt>
              <dd className="mt-2.5 text-[13.5px]/[1.7] text-white/70">
                <RichText text={faq.answer} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function LongFormClosingSection({
  content,
  related,
}: {
  content: LongFormContent;
  related?: LongFormLink[];
}) {
  const links = related ?? content.related;
  return (
    <section className="border-t border-white/10 bg-graphite-950 pb-16 pt-12">
      <Container>
        {links.length > 0 && (
          <>
            <h2 className="font-display text-[20px] font-extrabold uppercase text-white">Related reading</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex h-full items-center justify-between gap-3 rounded-xl bg-white/[0.04] p-5 text-[13px] font-semibold text-white ring-1 ring-white/10 transition-colors hover:ring-brand-500/50"
                  >
                    {item.label}
                    <ArrowRight aria-hidden className="size-3.5 shrink-0 text-brand-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <LongFormReferences references={content.references} className="mt-12" />
        <LongFormReviewNote review={content.review} className="mt-8" />
      </Container>
    </section>
  );
}

/** FAQPage node built from visible FAQ content only. */
export function longFormFaqJsonLd(url: string, content: LongFormContent) {
  if (!content.faqs.length) return [];
  return [
    {
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer) },
      })),
    },
  ];
}
