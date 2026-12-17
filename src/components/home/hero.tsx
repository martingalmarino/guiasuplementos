import { getArticle } from "@/data/articles";
import Image from "next/image";
import Link from "next/link";

const quickGuides = [
  { href: "/guias/mejores-creatinas-argentina", label: "Creatinas en Mercado Libre" },
  { href: "/guias/mejores-proteinas-whey", label: "Proteínas whey en Mercado Libre" },
  { href: "/guias/pre-entrenos-mercado-libre", label: "Pre-entrenos en Mercado Libre" },
] as const;

const heroPhoto = getArticle("whey-isolate-o-blend")?.image;

export function HomeHero() {
  if (!heroPhoto) return null;

  return (
    <section className="bg-canvas pt-7 pb-9 lg:pt-16 lg:pb-[72px]" aria-labelledby="inicio-titulo">
      <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-[72px]">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] lg:items-center lg:gap-6">
          <div>
            <p className="inline-flex h-8 items-center gap-2 rounded-full border border-[#D5E7C6] bg-pill pr-3.5 pl-2 text-[13px] font-medium leading-none text-pill-ink">
              <span className="inline-flex size-[18px] items-center justify-center rounded-full bg-badge text-on-badge" aria-hidden>
                <CheckIcon />
              </span>
              Guía independiente · Argentina
            </p>
            <h1
              id="inicio-titulo"
              className="mt-4 text-[36px] font-bold leading-[1.08] tracking-hero text-ink lg:mt-[22px] lg:text-hero lg:leading-hero"
            >
              Suplementos deportivos en Argentina, <span className="text-accent lg:block">explicados con criterio</span>
            </h1>
            <p className="mt-4 max-w-[560px] text-base leading-body text-copy lg:mt-[22px] lg:text-[18.5px]">
              Qué hace cada suplemento, para quién tiene sentido y qué mirar en la etiqueta antes de comprarlo en Mercado Libre. Empezá por el tipo que estás pensando tomar o andá directo a las guías de compra.
            </p>
            <div className="mt-6 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:flex-wrap lg:gap-3.5">
              <Link
                href="/guias"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-tile bg-primary px-[18px] py-3 text-center text-base font-medium whitespace-nowrap text-on-primary shadow-[0_6px_16px_rgba(221,19,80,0.22)] transition-colors duration-150 ease-out hover:bg-primary-hover motion-reduce:transition-none lg:w-auto lg:px-6"
              >
                Ver las guías de compra en Mercado Libre
                <ArrowIcon />
              </Link>
              <Link
                href="/metodologia"
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-tile border-[1.5px] border-ink bg-canvas px-[18px] py-3 text-center text-base font-medium whitespace-nowrap text-ink transition-colors duration-150 ease-out hover:bg-surface motion-reduce:transition-none lg:w-auto lg:px-6"
              >
                Cómo analizamos los suplementos
              </Link>
            </div>
            <p className="mt-[18px] flex max-w-[600px] gap-2.5 text-[13px] leading-normal text-muted lg:mt-[26px] lg:text-[13.5px]">
              <InfoIcon />
              <span>
                Sin rankings inventados: los puestos y precios de Mercado Libre se publican cuando cierra el relevamiento. Información educativa, no reemplaza la consulta con un profesional de la salud.
              </span>
            </p>
          </div>

          <div className="relative mt-[34px] lg:mt-0">
            <div className="relative h-[230px] overflow-hidden rounded-float bg-photo shadow-[0_24px_48px_-20px_rgba(17,17,17,0.22)] lg:ml-10 lg:h-[500px] lg:rounded-frame">
              <Image
                src={heroPhoto.src}
                alt={heroPhoto.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 600px, calc(100vw - 40px)"
                className="object-cover object-[50%_45%] lg:object-center"
              />
            </div>
            <Link
              href="/metodologia"
              className="absolute top-[-18px] right-2.5 z-10 flex max-w-[calc(100%-1.25rem)] items-center gap-2.5 rounded-float bg-ink py-2 pr-3 pl-2 text-on-footer shadow-[0_16px_32px_-12px_rgba(0,0,0,0.4)] lg:top-[-26px] lg:right-[-4px] lg:max-w-none lg:gap-3 lg:py-3 lg:pr-[18px] lg:pl-3"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-tile bg-badge text-on-badge lg:size-[38px]" aria-hidden>
                <ShieldIcon />
              </span>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-bold leading-tight lg:text-[14.5px]">Criterio editorial publicado</span>
                <span className="mt-0.5 block text-xs leading-snug text-footer-muted lg:text-[12.5px]">Dosis · Precio por dosis · Vendedor</span>
              </span>
            </Link>
            <nav
              aria-label="Guías de compra"
              className="relative z-10 mx-3.5 -mt-[30px] rounded-float border border-line bg-canvas px-4 pt-3.5 pb-1.5 shadow-[0_18px_40px_-14px_rgba(17,17,17,0.28)] lg:absolute lg:bottom-9 lg:left-[-4px] lg:mx-0 lg:mt-0 lg:w-[310px] lg:px-[18px] lg:pt-4 lg:pb-2"
            >
              <p className="mb-1.5 flex items-center gap-2 text-label font-bold tracking-[0.08em] text-link uppercase">
                <BookIcon />
                Guías de compra
              </p>
              <ul>
                {quickGuides.map((guide) => (
                  <li key={guide.href} className="border-t border-line">
                    <Link
                      href={guide.href}
                      className="flex min-h-11 items-center justify-between gap-2 py-2.5 text-[14.5px] font-medium text-ink"
                    >
                      {guide.label}
                      <ArrowIcon className="text-link" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[11px]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-px size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[15px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
    </svg>
  );
}
