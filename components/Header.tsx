import Link from "next/link";
import { MobileMenu } from "@/components/MobileMenu";
import { Wordmark } from "@/components/Wordmark";
import { primaryNav } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg">
      <div className="h-1 bg-primary" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="font-display text-[1.05rem] font-semibold tracking-tight text-ink"
        >
          <Wordmark />
        </Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex h-11 items-center px-3 text-sm font-medium text-ink hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {item.label}
                  {item.hint ? <span className="sr-only"> {item.hint}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
