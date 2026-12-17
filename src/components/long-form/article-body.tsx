import { ArrowRight, ExternalLink, Info, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { RichText } from "@/components/long-form/rich-text";
import { Button } from "@/components/ui/button";
import type {
  LongFormBlock,
  LongFormLink,
  LongFormReference,
  LongFormReview,
} from "@/lib/content/long-form";
import { cn } from "@/lib/utils";

/**
 * Renders long-form body content with the site's dark editorial styling.
 * Server component: no client JavaScript beyond what next/link adds.
 */
export function ArticleBody({ blocks, className }: { blocks: LongFormBlock[]; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: LongFormBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          id={block.id}
          className="mt-12 scroll-mt-28 font-display text-[22px]/[1.2] font-extrabold text-white first:mt-0"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-8 font-display text-[17px]/[1.3] font-extrabold text-white first:mt-0">
          {block.text}
        </h3>
      );
    case "h4":
      return (
        <h4 className="mt-6 text-[12.5px] font-bold uppercase tracking-[0.1em] text-brand-300">
          {block.text}
        </h4>
      );
    case "p":
      return (
        <p className="mt-4 text-[14.5px]/[1.75] text-white/70 first:mt-0">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-[14.5px]/[1.7] text-white/70">
              <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-brand-400" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mt-4 space-y-2.5">
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-3 text-[14.5px]/[1.7] text-white/70">
              <span
                aria-hidden
                className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-[11.5px] font-bold text-brand-300 ring-1 ring-brand-500/30"
              >
                {index + 1}
              </span>
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl ring-1 ring-white/10">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="bg-white/[0.06]">
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="px-4 py-3 align-bottom text-[11px] font-bold uppercase tracking-[0.1em] text-white/55"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-white/10 align-top">
                  {row.map((cell, cellIndex) =>
                    cellIndex === 0 ? (
                      <th
                        key={cellIndex}
                        scope="row"
                        className="min-w-[8rem] px-4 py-3.5 text-[13px]/[1.55] font-semibold text-white"
                      >
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={cellIndex} className="px-4 py-3.5 text-[13px]/[1.6] text-white/70">
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <div className="mt-6 flex gap-3 rounded-2xl border border-brand-500/30 bg-brand-500/[0.07] p-5 text-[14px]/[1.7] text-white/80">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-400" />
          <p>
            <RichText text={block.text} />
          </p>
        </div>
      );
    case "cta":
      return <CtaRow links={block.links} className="mt-6" />;
  }
}

export function CtaRow({ links, className }: { links: LongFormLink[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {links.map((link, index) => (
        <Button
          key={link.href + link.label}
          asChild
          size="sm"
          variant={index === 0 ? "primary" : "outline"}
          /* Supplied CTA labels can be long; let them wrap on narrow screens. */
          className="h-auto min-h-9 max-w-full whitespace-normal py-2 text-center"
        >
          {link.href.startsWith("#") ? (
            <a href={link.href}>
              {link.label}
              {index === 0 && <ArrowRight aria-hidden className="size-3.5" />}
            </a>
          ) : (
            <Link href={link.href}>
              {link.label}
              {index === 0 && <ArrowRight aria-hidden className="size-3.5" />}
            </Link>
          )}
        </Button>
      ))}
    </div>
  );
}

/** Visible references. External sources support the general information only. */
export function LongFormReferences({
  references,
  className,
}: {
  references: LongFormReference[];
  className?: string;
}) {
  if (!references.length) return null;
  return (
    <div id="references" className={cn("max-w-3xl scroll-mt-28", className)}>
      <h2 className="font-display text-[18px] font-extrabold uppercase text-white">References</h2>
      <ol className="mt-4 space-y-2.5">
        {references.map((reference) => (
          <li key={reference.href} className="text-[13px]/[1.6] text-white/65">
            <a
              href={reference.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-1.5 font-semibold text-brand-300 transition-colors hover:text-brand-200"
            >
              {reference.title}
              <ExternalLink aria-hidden className="mt-1 size-3 shrink-0" />
            </a>
            <span className="text-white/45"> — {reference.publisher}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[12px]/[1.6] text-white/45">
        External references support the general safety information on this page. They do not
        certify, list or endorse any PrestiVac product; equipment scope is stated only on the
        applicable PrestiVac certificate and model documentation.
      </p>
    </div>
  );
}

/** Rendered only once a named technical reviewer has approved the page. */
export function LongFormReviewNote({ review, className }: { review?: LongFormReview; className?: string }) {
  if (!review) return null;
  const date = new Date(`${review.reviewedOn}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return (
    <p className={cn("flex max-w-3xl items-center gap-2 text-[12px] text-white/55", className)}>
      <ShieldCheck aria-hidden className="size-4 shrink-0 text-brand-400" />
      Technical review: {review.reviewer}
      {review.role ? `, ${review.role}` : ""} — {date}
    </p>
  );
}
