import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { padIndex } from "@/lib/format";

export function GuideListItem({
  href,
  index,
  title,
  description,
}: {
  href: string;
  index: number;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group grid grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] items-center gap-3 border-b border-line py-5"
    >
      <span className="font-display text-sm font-semibold text-primary">
        {padIndex(index)}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-lg leading-snug tracking-tight text-ink group-hover:underline group-hover:decoration-primary/40 group-hover:underline-offset-4">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">
          {description}
        </span>
      </span>
      <ArrowIcon className="h-4 w-4 text-primary" />
    </Link>
  );
}
