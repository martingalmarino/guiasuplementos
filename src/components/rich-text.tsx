import { externalRel } from "@/lib/inline-text";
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
    const rel = externalRel(href);
    const label = typeof children === "string" ? children : "";
    if (rel.includes("sponsored") && label.startsWith("Ver ")) {
      return (
        <a
          href={href}
          className="inline-flex min-h-11 max-w-full items-center justify-center whitespace-normal rounded-sm bg-primary px-4 py-2 text-center text-sm font-medium text-on-primary no-underline hover:bg-primary-hover"
          target="_blank"
          rel={rel}
        >
          {children}
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      );
    }
    return (
      <a href={href} className={className} target="_blank" rel={rel}>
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
