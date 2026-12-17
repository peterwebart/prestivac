import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

const linkClass =
  "font-semibold text-brand-300 underline decoration-brand-500/40 underline-offset-2 transition-colors hover:text-brand-200";

/**
 * Renders the minimal inline markup used by long-form content: links and a
 * bold lead-in. External links open in a new tab; internal links use the
 * client router.
 */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    const at = match.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const [, label, href, bold] = match;
    if (bold !== undefined) {
      out.push(
        <strong key={at} className="font-semibold text-white">
          {bold}
        </strong>,
      );
    } else if (href.startsWith("/") || href.startsWith("#")) {
      out.push(
        <Link key={at} href={href} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      out.push(
        <a key={at} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>,
      );
    }
    last = at + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
