---
version: alpha
name: Guía Suplementos
description: Sistema visual del portal de suplementos para Argentina. Blanco, Roboto y un naranja de titular, con magenta reservado al llamado a Mercado Libre.
colors:
  primary: "#DD1350"
  primary-hover: "#9F1239"
  on-primary: "#FFFFFF"
  ink: "#111111"
  canvas: "#FFFFFF"
  surface: "#F7F7F7"
  line: "#E8E8E8"
  copy: "#333333"
  muted: "#555555"
  accent: "#F4592F"
  on-accent: "#111111"
  link: "#C2410C"
  badge: "#3F7D17"
  on-badge: "#FFFFFF"
  ml: "#FFE600"
  ml-ink: "#1A1A1A"
  ml-soft: "#FFFDE7"
  pill: "#F1F7EC"
  pill-ink: "#2F5F11"
  photo: "#F3EBDD"
  footer: "#0A0A0A"
  on-footer: "#FFFFFF"
  footer-muted: "#D6D6D6"
typography:
  display:
    fontFamily: Roboto
    fontSize: 3rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  hero:
    fontFamily: Roboto
    fontSize: 3.5rem
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: -0.02em
  headline:
    fontFamily: Roboto
    fontSize: 2rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  title:
    fontFamily: Roboto
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: Roboto
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Roboto
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
rounded:
  xs: 4px
  sm: 8px
  tile: 10px
  md: 12px
  float: 16px
  frame: 24px
  full: 999px
spacing:
  hairline: 4px
  compact: 8px
  stack: 16px
  section: 24px
  block: 40px
  touch: 44px
motion:
  quick:
    duration: 150ms
    timingFunction: ease-out
components:
  button-mercadolibre:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: "{spacing.touch}"
  button-mercadolibre-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "{spacing.touch}"
  button-hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.tile}"
    padding: 16px
    height: 52px
  button-hero-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.tile}"
    height: 52px
  button-hero-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.tile}"
    padding: 16px
    height: 52px
  pill-independent:
    backgroundColor: "{colors.pill}"
    textColor: "{colors.pill-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 8px
    height: 32px
  card-criterion:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-footer}"
    typography: "{typography.body}"
    rounded: "{rounded.float}"
    padding: 12px
  card-quick-guides:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.float}"
    padding: 16px
  hero-frame:
    backgroundColor: "{colors.photo}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.frame}"
  badge-category:
    backgroundColor: "{colors.badge}"
    textColor: "{colors.on-badge}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 8px
  tile-category:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.tile}"
    padding: 16px
  card-brand:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: 16px
  card-news:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.on-footer}"
    typography: "{typography.title}"
    rounded: "{rounded.tile}"
    padding: 16px
  logo-mark:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  logo-lockup:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    height: 40px
  logo-lockup-inverted:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.on-footer}"
    height: 40px
  link-inline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.link}"
    typography: "{typography.body}"
  prose:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.copy}"
    typography: "{typography.body}"
  meta:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  section-muted:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.copy}"
    typography: "{typography.body}"
    padding: 24px
  hairline:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    height: 1px
  notice-affiliate:
    backgroundColor: "{colors.ml-soft}"
    textColor: "{colors.ml-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.tile}"
    padding: 16px
  chip-mercadolibre:
    backgroundColor: "{colors.ml}"
    textColor: "{colors.ml-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 8px
  footer-bar:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.on-footer}"
    typography: "{typography.body}"
    padding: 24px
  footer-link:
    backgroundColor: "{colors.footer}"
    textColor: "{colors.footer-muted}"
    typography: "{typography.body}"
---

## Overview

Guía Suplementos es un portal editorial para comprar suplementos en Argentina, con lectura pensada para Mercado Libre. La interfaz es blanca, directa y comercial, sin la paleta papel/verde/arcilla ni la pareja Outfit + Newsreader.

La referencia de estilo es la claridad de un portal de fitness argentino: header blanco, tiles con borde suave, titulares naranja y un solo botón que lleva a comprar. No se copia el logo, los íconos ni las imágenes de ese sitio. Los logos de marcas que ya están en `public/images/brands/` se conservan tal cual.

Roboto es la única familia, en 400, 500 y 700, cargada con `next/font` (se autoaloja: no hay script de terceros en el cliente). Un solo H1 por página. El texto normal cumple WCAG AA (4.5:1). El naranja de titular solo entra en texto grande, donde el mínimo AA es 3:1.

## Colors

El fondo es blanco puro. El gris de superficie separa franjas sin teñir la página. La tinta hace los titulares que no son naranja; el cuerpo es un negro suave; el secundario es para meta y placeholders.

- **Canvas (#FFFFFF):** fondo de página, header y tarjetas.
- **Surface (#F7F7F7):** franjas, filas alternas de tablas y el estado activo del buscador.
- **Line (#E8E8E8):** bordes de tiles, tarjetas, inputs y separadores. No es texto.
- **Ink (#111111):** texto principal de tarjetas, navegación, la primera palabra del lockup sobre blanco y la mitad oscura de la cápsula.
- **Copy (#333333):** párrafos. En los tokens se llama `copy` para no chocar con la escala tipográfica `body`.
- **Muted (#555555):** fechas, origen de marca, placeholders y texto de apoyo. No bajar de este gris sobre blanco.
- **Accent (#F4592F):** titulares grandes (H1 de página y H2 de sección, desde 32px) y la mitad naranja de la cápsula. Sobre blanco da 3.32:1: alcanza AA de texto grande (≥24px, o ≥18.7px en negrita) y no alcanza el 4.5:1 del texto normal. No usarlo en links, badges, botones ni labels.
- **On accent (#111111):** el mismo valor que ink. Texto de la selección sobre el naranja, contraste 5.68:1.
- **Link (#C2410C):** links, el foco y las etiquetas chicas que necesitan color. Sobre blanco da 5.18:1 y sobre surface 4.83:1.
- **Primary (#DD1350):** único fondo del botón que lleva a Mercado Libre. Texto blanco, contraste 4.90:1.
- **Primary hover (#9F1239):** el mismo botón al pasar el puntero o al presionar. Sigue con texto blanco.
- **Badge (#3F7D17):** fondo de la pastilla de categoría. Texto blanco, contraste 5.05:1.
- **ML (#FFE600):** fondo del chip de Mercado Libre y borde del aviso de afiliados. Siempre con texto #1A1A1A (13.73:1). Nunca texto blanco sobre este amarillo.
- **ML soft (#FFFDE7):** fondo del aviso de afiliados. Texto #1A1A1A, contraste 16.95:1.
- **Pill (#F1F7EC):** fondo de la pastilla «Guía independiente · Argentina» del hero. Texto #2F5F11, contraste 6.96:1. El borde #D5E7C6 no es texto.
- **Photo (#F3EBDD):** fondo del marco de la foto del hero, del mismo beige de la imagen, visible solo mientras carga.
- **Footer (#0A0A0A):** pie completo. Texto blanco (19.80:1) y enlaces en #D6D6D6 (13.62:1).

## Typography

Una sola familia: Roboto. No hay serif, no hay segunda sans y no se importa otra fuente.

| Token | Uso | Tamaño | Peso |
| --- | --- | --- | --- |
| display | H1 del resto del portal | 48px | 700 |
| hero | H1 de la home | 56px | 700 |
| headline | H2 de sección | 32px | 700 |
| title | Títulos de tarjeta y H3 | 20px | 700 |
| body | Párrafos y links | 16px | 400 |
| label | Badges, eyebrows, meta | 12px | 500 |

En mobile el H1 puede bajar a 36px y el H2 a 30px: los dos siguen en el rango de texto grande. El H1 de la home usa el token `hero` (56px, interlineado 1.06) desde `lg` y 36px por debajo. El peso 500 es para navegación, badges, labels, botones y el resto del nombre en el lockup. El 400 es el cuerpo. El 700 es para titulares y la primera palabra del nombre.

Cargá la fuente así, con `display: swap` y los tres pesos:

```tsx
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});
```

## Layout

El contenido vive en una columna de 1120px con padding lateral de 20px en mobile y 32px desde `sm`. El hero de la home es la excepción: llega a 1440px, con 20px de padding en mobile y 72px desde `lg`, para que las dos columnas usen el ancho.

La home respeta este orden:

1. Header blanco. En mobile: hamburguesa, logo y botón de búsqueda (los tres con al menos 44px). En desktop: logo, navegación horizontal y el campo de búsqueda. El menú hamburguesa no se muestra en desktop.
2. Hero de la home, en dos columnas desde `lg` (la izquierda un poco más ancha, para que los dos botones queden en la misma fila a 1440px) y apilado por debajo. Izquierda: pastilla «Guía independiente · Argentina», el único H1 (tinta, con la frase «explicados con criterio» en `accent`), la bajada, el botón magenta a `/guias`, el botón de tinta a `/metodologia` y la nota de transparencia. Derecha: la foto editorial de la proteína, la tarjeta de criterio (enlace a `/metodologia`) y la tarjeta de guías de compra (enlaces a `/guias/mejores-creatinas-argentina`, `/guias/mejores-proteinas-whey` y `/guias/pre-entrenos-mercado-libre`). En 390px las tarjetas quedan dentro del padding y no hay scroll horizontal.
3. Seis categorías en tiles blancos, borde `line`, radio 10px e ícono. Grilla de 2 columnas en mobile, 3 en tablet y 6 en desktop. El título de esta sección es un H2.
4. Noticias y reseñas: una nota destacada y cuatro en grilla 2×2. La ilustración va a sangre, con un velo en degradé hacia `#0A0A0A`. El texto de la tarjeta es blanco y se apoya sobre la parte oscura del velo. Badge de categoría verde. El título se muestra completo: no se trunca con ellipsis.
5. Marcas en 2×4 en desktop (2 columnas en mobile). Misma tarjeta blanca, borde suave, radio 12px. Los logos de `public/images/brands/` no se redibujan ni se reemplazan.
6. Listado de guías de compra de Mercado Libre.
7. Footer negro de ancho completo, con columnas, descargo y copyright.

La nota y la guía de ranking usan la misma columna: aviso de afiliados, tabla de contenidos, cuerpo y, solo en la guía, tabla resumen y fichas de producto. En la guía de compra publicada, desde `lg`, el texto sigue al lado del sidebar y la tabla comparativa ocupa el ancho del artículo entre esos dos tramos.

## Elevation & Depth

Las sombras del portal son apenas una separación del blanco. Las sombras más largas quedan solo en el hero de la home.

El tile y la tarjeta de marca llevan una sombra de 1px de desplazamiento vertical, 2px de desenfoque y 6% de opacidad del `#111111` (`0 1px 2px rgba(17, 17, 17, 0.06)`). El desplegable del buscador usa `0 8px 24px rgba(17, 17, 17, 0.08)`. El drawer del menú usa `0 0 32px rgba(17, 17, 17, 0.12)` solo para despegarse del velo oscuro de atrás. El header se separa con el borde `line`, y el footer no tiene sombra.

El hero de la home es el único lugar con sombras más largas, para separar la foto y las tarjetas que la pisan: marco `0 24px 48px -20px rgba(17, 17, 17, 0.22)`, tarjeta de guías `0 18px 40px -14px rgba(17, 17, 17, 0.28)`, tarjeta de criterio `0 16px 32px -12px rgba(0, 0, 0, 0.4)` y botón magenta `0 6px 16px rgba(221, 19, 80, 0.22)`.

## Shapes

Los radios del portal viven entre 4px y 12px. El hero de la home es la excepción, porque la foto y las tarjetas que flotan encima necesitan más aire.

- **4px** en badges, chips y el foco no cambia el radio del control.
- **8px** en el botón de Mercado Libre de las fichas y los inputs. La cápsula del logo no usa este radio: es el trazo del isotipo.
- **10px** en tiles de categoría, tarjetas de noticias, el aviso de afiliados y los dos botones del hero.
- **12px** en tarjetas de marca, el resumen de ranking y los paneles laterales.
- **16px** (`float`) en la tarjeta de criterio y la de guías del hero. En mobile el marco de la foto usa este radio.
- **24px** (`frame`) en el marco de la foto del hero desde `lg`.
- **999px** (`full`) solo en la pastilla «Guía independiente · Argentina».

## Motion & Micro-interaction

Las transiciones duran 150ms con `ease-out` y solo cambian color de borde o de fondo. No hay saltos, escalas ni traslaciones al hover. Con `prefers-reduced-motion: reduce` el scroll es instantáneo y no se anima nada.

## Voice & Content Strategy

El texto está en español de Argentina, con voseo, y habla de comprar en Mercado Libre sin prometer resultados físicos. No es consejo médico: el footer y el descargo lo dicen.

No se inventan precios, puntajes ni puestos. Donde el corte de anuncios todavía no cerró, el dato se muestra como placeholder visible: «Precio pendiente», «Puntaje pendiente», «Producto pendiente de corte». El botón de esa ficha abre la búsqueda de la categoría en Mercado Libre, no un anuncio inventado, y el texto de al lado lo dice.

El aviso de afiliados aparece en la nota y en la guía, antes de cualquier enlace de compra. Dice que el enlace puede ser de afiliado, que la comisión no cambia el precio y que lo marcado como pendiente no es un dato.

## Components

- **Header** — blanco, borde inferior `line`, sticky. Logo: lockup horizontal (cápsula + wordmark) sobre blanco, enlace a la home. Nav desktop con el ítem activo subrayado en naranja (la raya es decoración; el texto del ítem sigue en tinta).
- **Búsqueda** — input de 44px de alto, borde `line`, radio 8px. En mobile es un botón de 44px que abre el campo. Las sugerencias usan superficie para la opción activa.
- **Tile de categoría** (`tile-category`) — blanco, borde `line`, radio 10px, ícono propio del portal y el nombre completo.
- **Tarjeta de noticia** (`card-news`) — ilustración a sangre, velo `linear-gradient` de transparente a `#0A0A0A`, texto blanco, badge verde. Título sin truncar.
- **Tarjeta de marca** (`card-brand`) — blanca, borde `line`, radio 12px. El logo oficial va en un recuadro de alto fijo (64px en mobile, 112px en desktop) para que no haya salto de layout.
- **Aviso de afiliados** (`notice-affiliate`) — fondo `#FFFDE7`, borde 1px `#FFE600`, texto `#1A1A1A`, radio 10px.
- **Chip Mercado Libre** (`chip-mercadolibre`) — fondo `#FFE600`, texto `#1A1A1A`.
- **Badge** (`badge-category`) — fondo verde, texto blanco, radio 4px. Sirve para la categoría de una nota o un puesto.
- **Botón Mercado Libre** (`button-mercadolibre`) — fondo magenta, texto blanco, alto 44px, radio 8px. Es el botón de cada ficha que abre un anuncio. Hover `#9F1239`. `rel="sponsored nofollow noopener noreferrer"` y `target="_blank"`.
- **Botón del hero** (`button-hero`, `button-hero-outline`) — el primario usa el mismo magenta y el mismo texto blanco (contraste 4.90:1), alto 52px, radio 10px, y lleva a `/guias`. No abre Mercado Libre: por eso no lleva `rel="sponsored"` ni `target="_blank"`. El secundario es borde `ink` de 1.5px, fondo blanco, texto `ink`, y lleva a `/metodologia`. En desktop van en la misma fila; en mobile, apilados a ancho completo.
- **Pastilla independiente** (`pill-independent`) — fondo `#F1F7EC`, texto `#2F5F11` (6.96:1), punto verde `badge` con tilde blanca. No es un enlace.
- **Marco del hero** (`hero-frame`) — foto `public/images/articulos/whey-isolate-o-blend.jpg` con `next/image`, recorte `cover` y alto reservado (230px en mobile, 500px desde `lg`) para que no haya salto. Fondo `#F3EBDD`.
- **Tarjeta de criterio** (`card-criterion`) — fondo `ink`, texto blanco, detalle en `#D6D6D6`, ícono sobre `badge`. Toda la tarjeta enlaza a `/metodologia`.
- **Tarjeta de guías** (`card-quick-guides`) — blanca, borde `line`, tres enlaces a las guías que ya existen. El rótulo usa `link`, no `accent`.
- **Tabla resumen** — en las guías que todavía no publican precios, cada puesto es una tarjeta en mobile y, desde `md`, una tabla con scroll horizontal contenido. Encabezados en tinta, celdas en body, placeholders en muted sobre superficie.
- **Tabla comparativa** (`GuideComparisonTable`) — el patrón de las guías de compra publicadas. Cambia la métrica y las columnas; no cambian la estructura ni los colores. Desde `lg` es una `<table>` al ancho del artículo: el sidebar queda junto al texto de antes y de después, no al lado de la tabla. El encabezado es `ink`, de dos líneas, alineado abajo. La primera línea es la etiqueta; la sublínea, en `#D6D6D6`, es la unidad o la dirección del orden ya aplicado («de menor a mayor» o «de mayor a menor»). No hay flecha. Los números van a la derecha, con cifras tabulares y sin salto de línea, en la misma alineación que su encabezado. La métrica principal lleva una barra proporcional al máximo de esa columna (gris `muted`, verde `badge` en la fila destacada) y un borde inferior `accent`. El nombre del producto entra en dos líneas y la presentación en una. El vendedor —con la capitalización del dato, sin mayúsculas forzadas— y su chip van en esa misma celda; el chip es una sola línea, sólido, verde si es tienda oficial y gris si es revendedor. El badge es factual, verde, en una línea, nunca una estrella ni un puntaje. El logo sale de `public/images/brands/` sin editar el archivo. El chip solo se muestra si la guía trae el tipo. «Ver en ML» es el botón magenta y «Ver ficha» es un link, apilados y centrados. Por debajo de `lg` hay una tarjeta por producto: debajo de `md` es la tarjeta angosta, con el costo principal en grande y el resto a la vista, sin desplegable; entre `md` y `lg` nombre, costo y precios quedan en una fila. Debajo van la leyenda, la fecha de actualización y la aclaración de que el orden mide precio, no calidad.
- **Ficha de producto** — badge, nombre del puesto, placeholders marcados y el botón magenta.
- **Tabla de contenidos** — lista de anclas a los H2. Cada ítem mide al menos 44px de alto. El link usa `link`.
- **Footer** (`footer-bar`, `footer-link`) — `#0A0A0A`, texto blanco, links `#D6D6D6`, área táctil de 44px. El lockup va en la versión invertida.

El foco visible es un outline de 2px en `#C2410C` con 3px de separación, en todos los controles. Las imágenes de logo llevan `alt=""` cuando el nombre de la marca ya está en el enlace; el resto de las imágenes lleva alt descriptivo. `next/image` usa un contenedor con ancho y alto definidos.

### Logo

El lockup es la cápsula diagonal partida en dos (naranja `accent` y tinta) más el nombre del sitio. El nombre sale de `name` en `src/config/site.ts`: la primera palabra en Roboto 700 y el resto en Roboto 500. El isotipo no lleva iniciales, así que sigue igual si el nombre cambia.

- **Clara** (`logo-lockup`), sobre canvas: cápsula naranja y tinta; primera palabra `ink`, resto `copy`. Header y fondos blancos.
- **Invertida** (`logo-lockup-inverted`), solo sobre footer `#0A0A0A`: cápsula naranja y blanca; primera palabra blanco, resto `footer-muted`.
- **Isotipo** (`logo-mark`): la cápsula sola. Favicon, ícono de Apple de 180px y manifest (192 y 512). Fondo blanco del tile. Mínimo 16px. No estirar, rotar ni rellenar el corte diagonal.
- **Altos:** 40px en el header desde `lg` y en el footer. En mobile el header usa 36px y puede bajar hasta 28px para dejar lugar a la hamburguesa y a la búsqueda (44px). Por debajo de 28px el wordmark no se usa.
- El enlace del logo mide al menos 44px de alto y su nombre accesible es el del sitio. El alto del gráfico está definido para que no haya salto de layout.

## Do's and Don'ts

- Usá el naranja `#F4592F` solo en H1, H2 de sección y la mitad naranja de la cápsula. En el H1 de la home va únicamente en la frase «explicados con criterio». Para links y texto de 16px o menos, usá `#C2410C`.
- Reservá el magenta `#DD1350` al botón que abre Mercado Libre y al botón primario del hero, que lleva a las guías de compra. El resto de las acciones (inicio, buscar, ver todas, cómo analizamos) son texto `link` o un botón de tinta.
- Poné texto `#1A1A1A` sobre el amarillo `#FFE600` y sobre `#FFFDE7`. No uses blanco ni gris sobre amarillo.
- Mostrá precios y puntajes solo cuando existan. Si no existen, el placeholder dice «pendiente» y no un número de relleno.
- Dejá los logos de `public/images/brands/` sin recortarlos, recolorerlos ni cambiarles el archivo.
- Mantené un solo H1 por página. Los puestos del ranking son H3 debajo de un H2.
- No trunques títulos de notas en mobile. Si no entran en una línea, crecen en alto.
- No uses radios mayores de 12px ni sombras largas fuera del hero de la home, ni una segunda familia tipográfica.
- No nombres un token de `spacing` `xs`, `sm`, `md`, `lg` o `xl`. En Tailwind v4 esos nombres pisan `max-w-*` y dejan títulos y paneles de unos pocos píxeles. Los pasos se llaman `hairline`, `compact`, `stack`, `section`, `block` y `touch`.
- No agregues scripts de analytics, widgets de Mercado Libre ni hotlink de imágenes externas.
- No publiques el sitio desde este sistema: el cambio de diseño no incluye deploy.
