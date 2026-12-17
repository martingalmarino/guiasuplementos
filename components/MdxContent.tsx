import type { ComponentProps } from "react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";

const linkClass =
  "font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

function MdxLink({ href = "", children }: ComponentProps<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={linkClass}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}

const components = {
  h1: ({ children }: ComponentProps<"h1">) => (
    <h2 className="mt-10 font-display text-2xl tracking-tight text-ink">{children}</h2>
  ),
  h2: ({ children }: ComponentProps<"h2">) => (
    <h2 className="mt-10 font-display text-2xl tracking-tight text-ink">{children}</h2>
  ),
  h3: ({ children }: ComponentProps<"h3">) => (
    <h3 className="mt-8 font-display text-xl tracking-tight text-ink">{children}</h3>
  ),
  p: ({ children }: ComponentProps<"p">) => (
    <p className="mb-4 text-base leading-relaxed text-ink">{children}</p>
  ),
  ul: ({ children }: ComponentProps<"ul">) => (
    <ul className="mb-4 list-disc space-y-2 pl-5 text-ink">{children}</ul>
  ),
  ol: ({ children }: ComponentProps<"ol">) => (
    <ol className="mb-4 list-decimal space-y-2 pl-5 text-ink">{children}</ol>
  ),
  li: ({ children }: ComponentProps<"li">) => (
    <li className="leading-relaxed">{children}</li>
  ),
  a: MdxLink,
  strong: ({ children }: ComponentProps<"strong">) => (
    <strong className="font-semibold">{children}</strong>
  ),
  blockquote: ({ children }: ComponentProps<"blockquote">) => (
    <blockquote className="mb-4 border-l-2 border-primary pl-4 text-muted">
      {children}
    </blockquote>
  ),
};

export function MdxContent({ source }: { source: string }) {
  return (
    <div className="mt-8">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
