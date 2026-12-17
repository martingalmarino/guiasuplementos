# Guía Suplementos

Portal de suplementación deportiva para Argentina. La home sigue el wireframe editorial: tipos de suplementos, noticias, marcas y guías de compra pensadas para Mercado Libre.

El nombre **Guía Suplementos** es provisorio. Para cambiarlo, editá `name` en [`src/config/site.ts`](src/config/site.ts). El header y el footer arman el wordmark con Roboto: la primera palabra en peso 700 y el resto en peso 500. El isotipo (la cápsula) no lleva letras.

Los SVG con el texto ya convertido a trazos, para este nombre, están en `public/brand/`. Sirven de referencia y para reexportar si cambia el nombre: lockup de 77.76px de alto, Roboto a 45.6px, pesos 700 y 500, sin tracking, colores de `DESIGN.md` (tinta `#111111` y cuerpo `#333333` sobre blanco; blanco y `#D6D6D6` sobre `#0A0A0A`).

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
