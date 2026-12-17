# Guía Suplementos

Portal de suplementación deportiva para Argentina. La home sigue el wireframe editorial: tipos de suplementos, noticias, marcas y guías de compra pensadas para Mercado Libre.

El nombre **Guía Suplementos** es provisorio. Para cambiarlo, editá `name` y `mark` en [`src/config/site.ts`](src/config/site.ts). Header, footer, metadata y datos estructurados leen ese archivo.

## Desarrollo

```bash
npm install
npm run dev
```

## Calidad

```bash
npm run lint
npm run build
```

## Rutas

- `/` home
- `/suplementos` y `/suplementos/[slug]`
- `/marcas` y `/marcas/[slug]`
- `/guias` y `/guias/[slug]`
- `/articulos` y `/articulos/[slug]`
- `/metodologia`, `/descargo`, `/buscar`

Los textos viven en `src/data/`. Las guías dejan el criterio y el lugar del ranking; el orden numerado se publica cuando cierra el corte de anuncios, sin inventar posiciones.
