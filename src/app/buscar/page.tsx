import { PageFallback } from "@/components/page-fallback";
import { searchContent } from "@/data/search";
import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Buscar",
    description: "Buscá suplementos, marcas, guías de Mercado Libre y notas de Guía Suplementos.",
    path: "/buscar",
  }),
  robots: { index: false, follow: true },
};

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export default function Page({ searchParams }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <SearchScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchScreen({ searchParams }: Props) {
  const resolved = await searchParams;
  const raw = resolved.q;
  const query = (Array.isArray(raw) ? raw[0] : raw ?? "").trim();
  const results = query ? searchContent(query) : [];

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
      <p className="text-label font-medium uppercase tracking-label text-link">Buscador</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Buscar</h1>
      <form action="/buscar" method="get" className="mt-6 max-w-xl" role="search">
        <label htmlFor="q" className="sr-only">
          Término de búsqueda
        </label>
        <input
          id="q"
          name="q"
          defaultValue={query}
          placeholder="Creatina, whey, Star Nutrition…"
          className="h-12 w-full rounded-sm border border-line bg-canvas px-5 text-base text-ink placeholder:text-muted"
        />
      </form>
      {query ? (
        <div className="mt-10">
          <p className="text-sm text-muted">
            {results.length === 0
              ? `Nada para «${query}». Probá con creatina, proteína o el nombre de una marca.`
              : `${results.length} ${results.length === 1 ? "resultado" : "resultados"} para «${query}».`}
          </p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {results.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-4 hover:text-link">
                  <span className="text-label font-medium uppercase tracking-label text-link">{item.type}</span>
                  <span className="mt-1 block font-medium text-ink">{item.title}</span>
                  <span className="mt-1 block text-sm text-muted">{item.kicker}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-8 max-w-xl text-copy">
          Escribí un suplemento, una marca o una guía. También podés entrar por{" "}
          <Link href="/suplementos" className="font-medium text-link hover:underline">
            tipos de suplementos
          </Link>
          ,{" "}
          <Link href="/marcas" className="font-medium text-link hover:underline">
            marcas
          </Link>{" "}
          o{" "}
          <Link href="/guias" className="font-medium text-link hover:underline">
            guías de Mercado Libre
          </Link>
          .
        </p>
      )}
    </div>
  );
}
