import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { BrandCard } from "@/components/BrandCard";
import { CategoryCard } from "@/components/CategoryCard";
import { GuideListItem } from "@/components/GuideListItem";
import { SectionHeader } from "@/components/SectionHeader";
import {
  getBrands,
  getCategories,
  getGuides,
  getHomeArticles,
} from "@/lib/content";
import { articlePath } from "@/lib/paths";

const limits = [
  {
    title: "Sin puntajes",
    text: "No hay rankings hasta publicar un método que se pueda revisar.",
  },
  {
    title: "Sin precios",
    text: "Esta versión no compara valores ni arma listas de ofertas.",
  },
  {
    title: "Sin datos de marcas",
    text: "Los nombres están para armar el directorio. La ficha sigue vacía.",
  },
] as const;

export function HomePage() {
  const categories = getCategories();
  const { featured, rest } = getHomeArticles();
  const brands = getBrands().slice(0, 8);
  const guides = getGuides();

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              Argentina · Independiente
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-[1.85rem] leading-[1.15] tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
              Guía independiente de suplementos en Argentina, para principiantes
              y avanzados
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Criterio para leer fichas, etiquetas y publicaciones. Sin
              rankings armados y sin promesas de resultado.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/empezar"
                className="inline-flex min-h-12 w-full items-center justify-center bg-lime px-5 text-base font-semibold text-ink hover:bg-[#c6e24a] sm:w-auto sm:min-w-40"
              >
                Empezar
                <span className="sr-only"> la guía para principiantes</span>
              </Link>
              <Link
                href="/metodologia"
                className="inline-flex min-h-12 w-full items-center justify-center px-2 text-base font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary sm:w-auto"
              >
                Cómo trabajamos
              </Link>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              Las notas, fichas y guías de esta versión son contenido de
              ejemplo. No publicamos precios, puntajes ni datos de marcas.
            </p>
          </div>
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="flex h-full flex-col border border-line bg-paper p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-primary">
                En esta versión
              </p>
              <ul className="mt-2 divide-y divide-line">
                {limits.map((item) => (
                  <li key={item.title} className="py-5">
                    <p className="font-display text-2xl tracking-tight text-ink">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <section className="py-14 md:py-20" aria-labelledby="tipos">
          <SectionHeader
            id="tipos"
            index="01"
            title="Explorar por tipos de suplementos"
            dek="Seis entradas para ordenar la lectura. El texto de cada una sigue en borrador."
            links={[{ href: "/suplementos", label: "Ver todo" }]}
          />
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {categories.map((category) => (
              <li key={category.slug}>
                <CategoryCard
                  href={`/suplementos/${category.slug}`}
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="pb-14 md:pb-20" aria-labelledby="notas">
          <SectionHeader
            id="notas"
            index="02"
            title="Noticias y reseñas"
            dek="Una nota destacada y cuatro borradores. Ninguno evalúa un producto."
            links={[
              { href: "/noticias", label: "Ver noticias" },
              { href: "/resenas", label: "Ver reseñas" },
            ]}
          />
          <div className="mt-8 grid items-stretch gap-4 lg:grid-cols-2">
            <ArticleCard
              variant="featured"
              href={articlePath(featured.kind, featured.slug)}
              title={featured.title}
              description={featured.description}
              date={featured.date}
              kind={featured.kind}
              placeholder={featured.placeholder}
            />
            <ul className="grid h-full grid-cols-2 gap-3 lg:grid-rows-2">
              {rest.map((article) => (
                <li key={article.slug} className="h-full">
                  <ArticleCard
                    variant="compact"
                    href={articlePath(article.kind, article.slug)}
                    title={article.title}
                    description={article.description}
                    date={article.date}
                    kind={article.kind}
                    placeholder={article.placeholder}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pb-14 md:pb-20" aria-labelledby="marcas">
          <SectionHeader
            id="marcas"
            index="03"
            title="Marcas de suplementos"
            dek="Nombres en texto, sin logos. La ficha no trae datos verificados."
            links={[{ href: "/marcas", label: "Ver todas las marcas" }]}
          />
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <BrandCard
                  href={`/marcas/${brand.slug}`}
                  name={brand.title}
                  placeholder={brand.placeholder}
                />
              </li>
            ))}
          </ul>
        </section>

        <section className="pb-16 md:pb-24" aria-labelledby="guias">
          <SectionHeader
            id="guias"
            index="04"
            title="Guías de compra para Mercado Libre"
            dek="Cómo leer una publicación antes de decidir. Títulos propios, sin precios."
            links={[{ href: "/guias-de-compra", label: "Ver todas" }]}
          />
          <ul className="mt-2">
            {guides.map((guide, index) => (
              <li key={guide.slug}>
                <GuideListItem
                  href={`/guias-de-compra/${guide.slug}`}
                  index={index + 1}
                  title={guide.title}
                  description={guide.description}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
