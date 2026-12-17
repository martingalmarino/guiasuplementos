import type { ReactNode } from "react";
import { site } from "@/config/site";
import { categories } from "@/data/categories";
import { featuredBrands } from "@/data/brands";
import { guides } from "@/data/guides";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-paper font-serif text-sm text-ink">
              {site.mark}
            </span>
            <span className="font-serif text-2xl tracking-tight">{site.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-paper/80">
            {site.description} Sirve si ya suplementás y también si recién empezás a entrenar.
          </p>
        </div>
        <FooterColumn title="Categorías">
          {categories.map((category) => (
            <FooterLink key={category.slug} href={`/suplementos/${category.slug}`}>
              {category.name}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title="Guías Mercado Libre">
          {guides.map((guide) => (
            <FooterLink key={guide.slug} href={`/guias/${guide.slug}`}>
              {guide.category} {guide.year}
            </FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title="Marcas y criterio">
          {featuredBrands.slice(0, 4).map((brand) => (
            <FooterLink key={brand.slug} href={`/marcas/${brand.slug}`}>
              {brand.name}
            </FooterLink>
          ))}
          <FooterLink href="/marcas">Ver todas las marcas</FooterLink>
          <FooterLink href="/metodologia">Metodología de análisis</FooterLink>
          <FooterLink href="/descargo">Descargo informativo</FooterLink>
        </FooterColumn>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1120px] px-5 py-6 sm:px-8">
          <p className="max-w-3xl text-xs leading-5 text-paper/80">
            La información de {site.name} es educativa. No reemplaza la consulta con
            un médico o un licenciado en nutrición. Los suplementos no diagnostican,
            tratan ni previenen enfermedades. Si estás embarazada, tomás medicación o
            tenés una condición de salud, consultá antes de suplementarte.
          </p>
          <p className="mt-4 text-xs text-paper/70">
            © {site.editionYear} {site.name}. Argentina.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/50">{title}</h2>
      <div className="mt-3 flex flex-col gap-2">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-sm text-paper/80 hover:text-paper">
      {children}
    </Link>
  );
}
