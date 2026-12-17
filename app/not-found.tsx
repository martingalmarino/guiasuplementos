import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl tracking-tight text-ink md:text-5xl">
        Página no encontrada
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        Ese enlace no está en la guía.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-12 items-center justify-center bg-lime px-5 font-semibold text-ink hover:bg-[#c6e24a]"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
