import Link from "next/link";
import { ExampleMark } from "@/components/ExampleMark";
import { initials } from "@/lib/format";

export function BrandCard({
  href,
  name,
  placeholder,
}: {
  href: string;
  name: string;
  placeholder: boolean;
}) {
  return (
    <Link
      href={href}
      className="flex h-full flex-col border border-line bg-paper p-4 hover:border-primary"
    >
      <span
        aria-hidden="true"
        className="font-display text-2xl tracking-tight text-primary"
      >
        {initials(name)}
      </span>
      <span className="mt-4 font-display text-lg leading-tight tracking-tight text-ink">
        {name}
      </span>
      <span className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
        <span>Ficha en preparación</span>
        {placeholder ? (
          <span className="text-primary">
            <ExampleMark />
          </span>
        ) : null}
      </span>
    </Link>
  );
}
