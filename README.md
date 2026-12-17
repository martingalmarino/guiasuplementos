# Guía Suplementos

Portal editorial de suplementos deportivos para Argentina. El nombre es provisorio y vive solo en [`lib/site.ts`](lib/site.ts).

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

La URL canónica sale de `NEXT_PUBLIC_SITE_URL`. Si no está definida, se usa `http://localhost:3000`. Copiá [`.env.example`](.env.example) a `.env.local` para fijarla.

## Contenido MDX

Los textos están en `content/`, con frontmatter validado en [`lib/schemas.ts`](lib/schemas.ts).

| Carpeta | Ruta |
| --- | --- |
| `content/suplementos` | `/suplementos/[slug]` |
| `content/articulos` | `/noticias/[slug]` o `/resenas/[slug]`, según `kind` |
| `content/marcas` | `/marcas/[slug]` |
| `content/guias` | `/guias-de-compra/[slug]` |
| `content/paginas` | páginas fijas (`empezar`, `sobre-nosotros`, `metodologia`, `politica-editorial`, `aviso-de-afiliados`, `contacto`, `privacidad`) |

Para sumar una nota:

1. Creá `content/articulos/mi-nota.mdx`. El nombre del archivo es el slug.
2. Completá el frontmatter: `title`, `description`, `draft`, `placeholder`, `updated`, `date`, `order`, `kind` (`noticia` o `resena`) y `featured`.
3. Escribí el cuerpo en Markdown. No uses un H1: la plantilla ya lo pone con el título. Los enlaces internos van con ruta absoluta del sitio, por ejemplo `[Empezar](/empezar)`.
4. Con `draft: true` o `placeholder: true` la página se ve en el sitio, lleva `noindex` y no entra al sitemap. Para publicarla, pasá las dos marcas a `false`.
5. No completes precios, puntajes ni datos de marca si no están verificados. El build falla si el frontmatter no coincide con el esquema.

Las páginas de ejemplo de este repositorio están marcadas como borrador a propósito.
