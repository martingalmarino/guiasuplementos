import { site } from "@/config/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-[1120px] flex-col justify-center px-5 py-20 sm:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">404</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">Esta página no está</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-ink-soft">
        El enlace no coincide con una ficha de {site.name}. Podés volver al inicio o buscar por suplemento, marca o guía.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="rounded-full bg-forest px-5 py-3 text-sm font-medium text-paper">
          Ir al inicio
        </Link>
        <Link href="/buscar" className="rounded-full border border-line bg-card px-5 py-3 text-sm font-medium">
          Buscar
        </Link>
      </div>
    </div>
  );
}
