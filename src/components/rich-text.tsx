import Link from "next/link";
import { Fragment, type ReactNode } from "react";

const TOKEN = /(\[[^\]]+\]\([^)\s]+\))|(\*\*[^*]+\*\*)|(\*[^*]+\*)/g;

export function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let index = 0;

  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const token = match[0];
    if (token.startsWith("[")) {
      const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(token);
      if (link) {
        nodes.push(
          <InlineLink key={index} href={link[2]}>
            {link[1]}
          </InlineLink>,
        );
      }
    } else if (token.startsWith("**")) {
      nodes.push(
        <strong key={index} className="font-bold text-ink">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      nodes.push(<em key={index}>{token.slice(1, -1)}</em>);
    }
    last = start + token.length;
    index += 1;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return <Fragment>{nodes}</Fragment>;
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  const className = "font-medium text-link underline underline-offset-2 [overflow-wrap:anywhere]";
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (se abre en una pestaña nueva)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
