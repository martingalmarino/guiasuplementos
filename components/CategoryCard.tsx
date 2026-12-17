import Link from "next/link";
import { ArrowIcon, CategoryIcon } from "@/components/icons";
import type { CategoryIconName } from "@/lib/schemas";

export function CategoryCard({
  href,
  title,
  description,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: CategoryIconName;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col border border-line bg-paper p-4 transition-colors hover:border-primary"
    >
      <span className="inline-flex h-11 w-11 items-center justify-center bg-sand text-primary">
        <CategoryIcon name={icon} />
      </span>
      <span className="mt-4 font-display text-lg leading-tight tracking-tight text-ink group-hover:underline group-hover:decoration-primary/40 group-hover:underline-offset-4">
        {title}
      </span>
      <span className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {description}
      </span>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        Ver
        <ArrowIcon className="h-4 w-4" />
      </span>
    </Link>
  );
}
