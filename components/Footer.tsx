import type { ReactNode } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { getBrands, getCategories } from "@/lib/content";
import { libraryPages, readNav, site } from "@/lib/site";

function Column({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <nav aria-labelledby={id}>
      <p id={id} className="font-display text-sm font-semibold text-lime">
        {title}
      </p>
      {children}
    </nav>
  );
}

const linkClass =
  "block py-2 text-sm text-bg underline decoration-foam/80 underline-offset-4 hover:decoration-lime";

export function Footer() {
  const categories = getCategories();
  const brands = getBrands();
  const institutional = libraryPages.filter((page) => page.footer);

  return (
    <footer id="pie" className="mt-auto bg-primary text-bg">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-semibold tracking-tight">
              <Wordmark accentClassName="text-lime" />
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-foam">
              {site.description}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-foam">
              {site.medicalDisclaimer}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            <Column id="pie-explorar" title="Explorar">
              <ul className="mt-3">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/suplementos/${category.slug}`}
                      className={linkClass}
                    >
                      {category.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Column>
            <Column id="pie-leer" title="Leer">
              <ul className="mt-3">
                {readNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                      {item.hint ? <span className="sr-only"> {item.hint}</span> : null}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/marcas" className={linkClass}>
                    Marcas
                  </Link>
                </li>
              </ul>
            </Column>
            <Column id="pie-medio" title="El medio">
              <ul className="mt-3">
                {institutional.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Column>
          </div>
        </div>
        <div className="mt-12 border-t border-white/15 pt-6">
          <p className="text-sm font-semibold text-lime">Marcas</p>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link href={`/marcas/${brand.slug}`} className={linkClass}>
                  {brand.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-foam">
            © {site.copyrightYear} {site.name}. Hecho para lectores en Argentina.
          </p>
        </div>
      </div>
    </footer>
  );
}
