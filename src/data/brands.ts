import type { Brand, BrandTone } from "@/data/types";

export const brandToneClass: Record<BrandTone, string> = {
  ink: "bg-ink text-on-footer",
  forest: "bg-badge text-on-badge",
  clay: "bg-link text-on-footer",
  olive: "bg-footer text-on-footer",
};

export const brands: Brand[] = [
  {
    slug: "star-nutrition",
    name: "Star Nutrition",
    logo: "/images/brands/star-nutrition.png",
    monogram: "SN",
    origin: "Argentina",
    focus: "Creatina, proteína y pre-entreno",
    summary:
      "Una de las marcas locales que más se ven en el gimnasio y en Mercado Libre. Aparece en creatina, proteína y pre-entreno.",
    body: [
      "Star Nutrition ocupa mucho lugar en la góndola argentina. Eso no la vuelve automáticamente la mejor compra: la vuelve imposible de ignorar cuando se compara precio, formato y vendedor.",
      "En esta ficha no hay un puesto. Está el mapa de categorías donde entra al análisis y el criterio con el que vamos a leer sus anuncios.",
    ],
    categories: ["creatinas", "proteinas", "pre-entrenos"],
    featured: true,
    tone: "forest",
  },
  {
    slug: "ena-sport",
    name: "ENA Sport",
    logo: "/images/brands/ena.svg",
    monogram: "ENA",
    origin: "Argentina",
    focus: "Línea amplia de suplementación",
    summary:
      "Marca argentina de catálogo ancho: proteína, creatina, ganadores y pre-entrenos conviven en la misma familia.",
    body: [
      "ENA aparece en casi todas las categorías que mira alguien que entrena en Argentina. El catálogo amplio pide leer producto por producto: el nombre de la marca no iguala las fichas.",
      "La comparación va a separar líneas por dosis, tamaño de servicio y precio real en Mercado Libre, no por la foto del atleta.",
    ],
    categories: ["creatinas", "proteinas", "ganador-de-peso", "pre-entrenos"],
    featured: true,
    tone: "ink",
  },
  {
    slug: "gentech",
    name: "Gentech",
    logo: "/images/brands/gentech.png",
    monogram: "GT",
    origin: "Argentina",
    focus: "Proteína y creatina de consumo masivo",
    summary:
      "Presencia fuerte en proteína y creatina, con precios que suelen competir en la franja más buscada de Mercado Libre.",
    body: [
      "Gentech es una marca que mucha gente prueba primero porque está a mano y el precio entra. Esa es justo la franja donde más importa mirar gramos por servicio y no solo el tamaño del pote.",
      "La ficha queda lista para el cruce de anuncios. Hasta entonces, el valor está en saber en qué categorías pesa y qué no alcanza con el logo.",
    ],
    categories: ["creatinas", "proteinas", "ganador-de-peso"],
    featured: true,
    tone: "olive",
  },
  {
    slug: "pulver",
    name: "Pulver",
    logo: "/images/brands/pulver.png",
    monogram: "PV",
    origin: "Argentina",
    focus: "Proteína y creatina",
    summary:
      "Marca local muy presente en proteína y creatina, habitual en quien ya compara un poco más que el primer resultado.",
    body: [
      "Pulver suele aparecer cuando la búsqueda deja atrás el anuncio más barato y empieza a mirar ficha. Igual hay que leer el servicio: el posicionamiento no reemplaza los gramos.",
      "Entra al análisis de creatina y de whey de la edición 2027 con el mismo rasero que el resto.",
    ],
    categories: ["creatinas", "proteinas"],
    featured: true,
    tone: "clay",
  },
  {
    slug: "gold-nutrition",
    name: "Gold Nutrition",
    logo: "/images/brands/gold-nutrition.png",
    monogram: "GN",
    origin: "Argentina",
    focus: "Whey, creatina y aminoácidos",
    summary:
      "Otra marca argentina fácil de encontrar en Mercado Libre, con presencia en proteína, creatina y aminoácidos.",
    body: [
      "Gold Nutrition compite en las búsquedas más concurridas. Conviene no mezclarla, por el nombre, con líneas internacionales que usan «gold» en el producto.",
      "La ficha marca las categorías donde vamos a contrastar dosis y precio. No adelanta un ganador.",
    ],
    categories: ["creatinas", "proteinas", "aminoacidos"],
    featured: true,
    tone: "forest",
  },
  {
    slug: "optimum-nutrition",
    name: "Optimum Nutrition",
    logo: "/images/brands/optimum-nutrition.svg",
    monogram: "ON",
    origin: "Internacional",
    focus: "Whey de referencia global",
    summary:
      "Marca internacional muy vendida en Mercado Libre Argentina, sobre todo por la proteína Gold Standard.",
    body: [
      "Optimum Nutrition es la referencia que mucha gente ya conoce antes de buscar en pesos. En Argentina el precio, el vendedor y el canal de importación cambian la cuenta: el mismo nombre no sale igual en todos los anuncios.",
      "En la guía de whey vamos a mirar precio por servicio y señales del vendedor, no solo la fama del pote.",
    ],
    categories: ["proteinas", "aminoacidos"],
    featured: true,
    tone: "ink",
  },
  {
    slug: "bsn",
    name: "BSN",
    logo: "/images/brands/bsn.svg",
    monogram: "BSN",
    origin: "Internacional",
    focus: "Pre-entreno y proteína",
    summary:
      "Marca internacional asociada a pre-entrenos y proteína, presente en Mercado Libre con varias presentaciones.",
    body: [
      "BSN se busca mucho por el pre-entreno. Ahí el dato que importa es la cafeína declarada y el tamaño real del servicio, no el claim de energía.",
      "También aparece en proteína. Cada línea se lee aparte: un pre-entreno conocido no valida solo el batido.",
    ],
    categories: ["pre-entrenos", "proteinas"],
    featured: true,
    tone: "clay",
  },
  {
    slug: "nutremax",
    name: "Nutremax",
    logo: "/images/brands/nutremax.svg",
    monogram: "NX",
    origin: "Argentina",
    focus: "Suplementación local de catálogo amplio",
    summary:
      "Marca argentina de presencia constante en comercios y en Mercado Libre, con varias familias de producto.",
    body: [
      "Nutremax entra en la comparación local porque se cruza seguido en búsquedas de creatina, proteína y ganadores. El análisis va a tratarla con los mismos criterios de dosis y precio.",
      "Esta página es la ficha de marca. El orden frente a otras sale en las guías, cuando el cruce de anuncios esté cerrado.",
    ],
    categories: ["creatinas", "proteinas", "ganador-de-peso", "vitaminas"],
    featured: true,
    tone: "olive",
  },
  {
    slug: "mervick-lab",
    name: "Mervick Lab",
    monogram: "ML",
    origin: "Argentina",
    focus: "Líneas de laboratorio local",
    summary:
      "Laboratorio argentino que aparece en proteína, creatina y combinaciones que se venden como fórmulas listas.",
    body: [
      "Mervick se ve en anuncios que prometen combinaciones —creatina con otros nutrientes, proteínas con claim de pureza—. Justo por eso hay que separar el producto base del extra que encarece el frasco.",
      "Queda en observación para las guías de creatina y proteína.",
    ],
    categories: ["creatinas", "proteinas"],
    featured: false,
    tone: "ink",
  },
  {
    slug: "ultratech",
    name: "UltraTech",
    monogram: "UT",
    origin: "Argentina",
    focus: "Precio de entrada en proteína y creatina",
    summary:
      "Marca local que suele competir por precio en creatina, proteína y ganadores de peso.",
    body: [
      "UltraTech aparece cuando la búsqueda ordena por menor precio. Esa franja es la que más hay que leer: el ahorro sirve si el servicio trae lo que dice.",
      "Entra al mismo cruce de precio por gramo que las marcas más conocidas. Un precio bajo no es, por sí solo, una alerta ni una virtud.",
    ],
    categories: ["creatinas", "proteinas", "ganador-de-peso"],
    featured: false,
    tone: "forest",
  },
  {
    slug: "universal-nutrition",
    name: "Universal Nutrition",
    monogram: "UN",
    origin: "Internacional",
    focus: "Proteína y packs de rendimiento",
    summary:
      "Marca internacional clásica en proteína y en packs que se consiguen por importación en Mercado Libre.",
    body: [
      "Universal se busca por nombre, sobre todo en proteína. En Argentina conviene mirar si el anuncio es de un vendedor con historial y si el formato coincide con la línea original.",
      "No adelantamos posición. La ficha deja claro en qué guías va a ser parte de la comparación.",
    ],
    categories: ["proteinas", "aminoacidos"],
    featured: false,
    tone: "clay",
  },
  {
    slug: "xtrenght",
    name: "Xtrenght",
    monogram: "XT",
    origin: "Argentina",
    focus: "Distribución amplia en suplementos",
    summary:
      "Marca argentina fácil de encontrar, con presencia en proteína, creatina y pre-entreno.",
    body: [
      "Xtrenght compite en visibilidad. En Mercado Libre eso se traduce en muchos anuncios parecidos y precios que se pisan. El trabajo de la guía es separar servicio, dosis y vendedor.",
      "Figura en el directorio para que la marca tenga ficha propia, no para declararla ganadora de ninguna categoría.",
    ],
    categories: ["creatinas", "proteinas", "pre-entrenos"],
    featured: false,
    tone: "olive",
  },
];

export const featuredBrands = brands.filter((brand) => brand.featured);

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
