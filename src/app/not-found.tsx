import { site } from "@/config/site";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-[1120px] flex-col justify-center px-5 py-20 sm:px-8">
      <p className="text-label font-medium uppercase tracking-label text-link">404</p>
      <h1 className="mt-3 text-4xl font-bold leading-display tracking-display text-accent sm:text-display">Esta página no está</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-copy">
        El enlace no coincide con una ficha de {site.name}. Podés volver al inicio o buscar por suplemento, marca o guía.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm font-medium text-on-footer">
          Ir al inicio
        </Link>
        <Link href="/buscar" className="inline-flex min-h-11 items-center rounded-sm border border-line bg-canvas px-5 text-sm font-medium text-ink">
          Buscar
        </Link>
      </div>
    </div>
  );
}
