import type { ArticleImage } from "@/data/types";
import Image from "next/image";

const externalLinkClass = "font-medium text-link underline underline-offset-2";

export function ArticleHero({ image }: { image: ArticleImage }) {
  return (
    <figure className="mb-8">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority
        fetchPriority="high"
        sizes="(min-width: 1024px) 728px, 100vw"
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        className="h-auto w-full rounded-md"
      />
      <figcaption className="mt-3 text-sm leading-6 text-muted">
        {image.caption ? <span className="text-copy">{image.caption} </span> : null}
        <a href={image.creditUrl} className={externalLinkClass} target="_blank" rel="noopener noreferrer">
          {image.credit}
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
        {" · "}
        <a href={image.licenseUrl} className={externalLinkClass} target="_blank" rel="noopener noreferrer">
          {image.license}
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        </a>
      </figcaption>
    </figure>
  );
}

/** Foto a sangre dentro de una tarjeta que ya reserva alto. */
export function ArticleCover({ image, sizes }: { image: ArticleImage; sizes: string }) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      style={{ width: "100%", height: "100%" }}
      className="absolute inset-0 object-cover"
    />
  );
}

/** Miniatura 16:9. El contenedor fija la relación para que el alto no salte. */
export function ArticleThumb({ image, sizes }: { image: ArticleImage; sizes: string }) {
  return (
    <span className="relative block aspect-video overflow-hidden rounded-tile bg-surface">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        style={{ width: "100%", height: "100%" }}
        className="absolute inset-0 object-cover"
      />
    </span>
  );
}
