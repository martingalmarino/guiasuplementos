import type { Guide } from "@/data/types";
import { site } from "@/config/site";

export const guides: Guide[] = [
  {
    slug: "mejores-creatinas-argentina",
    title: "Mejores creatinas monohidratadas en Argentina según precio y presentación",
    seoTitle: "Mejores creatinas en Argentina | Precio por 5 g",
    seoDescription:
      "Compará creatinas monohidratadas de 300 g en Mercado Libre Argentina por precio, envase y costo por 5 g. Aprendé a revisar el rótulo y el vendedor.",
    excerpt:
      "Qué creatina monohidrato de 300 g conviene en Mercado Libre Argentina según el precio por 5 g, cómo elegirla y cómo tomarla.",
    category: "Creatinas",
    categorySlug: "creatinas",
    year: site.editionYear,
    showEditionYear: false,
    updated: "2026-12-18",
    surveyedAt: "2026-12-18",
    readingMinutes: 14,
    image: {
      src: "/images/guias/mejores-creatinas-argentina.jpg",
      width: 1600,
      height: 900,
      alt: "Pote negro con etiqueta blanca que dice CREATINE junto a una cuchara dosificadora y polvo blanco desparramado sobre una mesada clara",
      credit: "Foto: Alex Saks / Unsplash",
      creditUrl: "https://unsplash.com/@alexsaks",
      license: "Unsplash License",
      licenseUrl: "https://unsplash.com/license",
    },
    criteria: [
      "Monohidrato puro, sin sabor, en envase de 300 g",
      "Una referencia por marca: la publicación más económica",
      "Orden por precio de 5 g de creatina, no por el precio del envase",
      "Vendedor, reputación y fotos del rótulo antes de pagar",
    ],
    watchouts: [
      "Comparar el precio del envase cuando la porción no es de 5 g de creatina",
      "Saborizadas que parecen más baratas y rinden menos creatina por medida",
      "Ofertas de la misma publicación con precios distintos",
    ],
    sections: [],
  },
  {
    slug: "mejores-proteinas-whey",
    title: `Las mejores proteínas whey en Mercado Libre Argentina (${site.editionYear})`,
    excerpt:
      "Entre concentrado, isolate y blends con nombre de laboratorio, el anuncio mezcla gramos de proteína con marketing. Esta guía ordena qué mirar antes de elegir el pote.",
    category: "Proteínas",
    categorySlug: "proteinas",
    year: site.editionYear,
    updated: "2026-12-09",
    readingMinutes: 9,
    criteria: [
      "Gramos de proteína por servicio declarado",
      "Tipo de suero: concentrado, isolate o blend con composición visible",
      "Precio por cada 25 g de proteína",
      "Azúcares y tamaño real del servicio",
      "Vendedor y consistencia del anuncio",
    ],
    watchouts: [
      "Matrices proteicas sin porcentajes",
      "Comparar baldes de distinto peso como si fueran iguales",
      "Claims de definición que la etiqueta no respalda",
    ],
    sections: [
      {
        heading: "El problema de la búsqueda",
        paragraphs: [
          "La [proteína whey](/suplementos/proteinas) en Mercado Libre devuelve concentrados correctos, isolates caros y blends que se apoyan en la palabra. El que recién empieza no tiene por qué saber la diferencia desde la miniatura.",
          "La guía va a separar esas familias y va a mostrar el precio de la proteína que realmente tomás, no el del envase.",
        ],
      },
      {
        heading: "Cómo se va a leer cada puesto",
        paragraphs: [
          "Cada marca va a tener una ficha corta: tipo de proteína, servicio, precio relativo y una observación de uso. Si el anuncio no deja ver la composición, no entra al corte principal.",
        ],
      },
    ],
  },
  {
    slug: "pre-entrenos-mercado-libre",
    title: `Pre-entrenos en Mercado Libre Argentina: cuáles rinden y cuáles evitar (${site.editionYear})`,
    excerpt:
      "Un pre-entreno puede ser cafeína bien dosificada o un cóctel que no declara miligramos. Acá separamos lo que puede rendir en el entrenamiento de lo que solo pica en la boca.",
    category: "Pre-entrenos",
    categorySlug: "pre-entrenos",
    year: site.editionYear,
    updated: "2026-11-28",
    readingMinutes: 8,
    criteria: [
      "Cafeína en miligramos por servicio",
      "Dosis de beta-alanina o citrulina si el anuncio las destaca",
      "Cantidad de servicios del pote",
      "Advertencias legibles y coherencia con la etiqueta",
      "Precio por servicio efectivo",
    ],
    watchouts: [
      "Fórmulas propietarias sin miligramos",
      "Nombres «hardcore» que no declaran estimulantes",
      "Usar el producto para tapar falta de sueño",
    ],
    sections: [
      {
        heading: "Rinde o solo se siente",
        paragraphs: [
          "El picor, el sabor fuerte y el color del agua no miden rendimiento. La cafeína declarada sí permite comparar y decidir si ese scoop cabe en tu día.",
          "La guía va a marcar productos que se pueden leer y productos que conviene evitar justamente porque no se pueden leer.",
        ],
      },
      {
        heading: "El corte de la edición",
        paragraphs: [
          "Vamos a mirar los [pre-entrenos](/suplementos/pre-entrenos) que más se cruzan en Mercado Libre Argentina y ordenarlos por transparencia de fórmula y costo por servicio. El que esconde la cafeína queda del lado de «evitar», aunque venda mucho.",
        ],
      },
    ],
  },
  {
    slug: "ganadores-de-peso-mercado-libre",
    title: `Ganadores de peso en Mercado Libre: cómo no pagar de más (${site.editionYear})`,
    excerpt:
      "El ganador promete kilos. A veces los cumple con maltodextrina y un puñado de proteína. La guía muestra cómo leer el servicio real y el costo de la comida que dice reemplazar.",
    category: "Ganador de peso",
    categorySlug: "ganador-de-peso",
    year: site.editionYear,
    updated: "2026-12-04",
    readingMinutes: 7,
    criteria: [
      "Proteína por servicio, además de las calorías",
      "Origen de los carbohidratos cuando la ficha lo dice",
      "Tamaño del servicio que una persona usa de verdad",
      "Precio comparado con armar un batido equivalente",
      "Para quién está pensado: subir de peso, no definir",
    ],
    watchouts: [
      "Servicios enormes que inflan la tabla",
      "Promesas de kilos en plazos imposibles",
      "Poca proteína escondida en un balde grande",
    ],
    sections: [
      {
        heading: "No es un suplemento para todo el mundo",
        paragraphs: [
          "El [ganador de peso](/suplementos/ganador-de-peso) es una herramienta de excedente. Si te cuesta llegar a las calorías, puede ayudar. Si estás en definición, sobra. La guía va a decirlo en cada ficha para que el anuncio no lo tape.",
        ],
      },
      {
        heading: "La comparación que vamos a hacer",
        paragraphs: [
          "Cada puesto va a mostrar qué parte del servicio es proteína y qué parte es caloría barata, y si el precio le gana a armar lo mismo con comida más un scoop de whey. Si no le gana, el puesto lo va a decir.",
        ],
      },
    ],
  },
  {
    slug: "aminoacidos-sin-comprar-de-mas",
    title: `Aminoácidos en Argentina: BCAA, EAA y glutamina sin comprar de más (${site.editionYear})`,
    excerpt:
      "Si ya tomás proteína completa, muchos aminoácidos repiten lo mismo a otro precio. Esta guía marca cuándo suman y cuándo sobran en Mercado Libre.",
    category: "Aminoácidos",
    categorySlug: "aminoacidos",
    year: site.editionYear,
    updated: "2026-11-22",
    readingMinutes: 7,
    criteria: [
      "Dosis en gramos por servicio",
      "Tipo: BCAA, EAA, glutamina u otro, sin mezclarlos en un mismo juicio",
      "Costo comparado con un servicio de proteína completa",
      "Una razón de uso concreta, no un claim de recuperación",
    ],
    watchouts: [
      "BCAA vendido como comida",
      "Fórmulas recuperadoras sin dosis",
      "Llevarse tres frascos que pisan la misma función",
    ],
    sections: [
      {
        heading: "El orden de compra",
        paragraphs: [
          "Comida primero, proteína completa si falta, [aminoácido suelto](/suplementos/aminoacidos) solo con un motivo. La guía de Mercado Libre va a usar ese orden para no recomendar un frasco que un scoop de whey ya cubre.",
        ],
      },
      {
        heading: "Qué va a separar el ranking",
        paragraphs: [
          "No vamos a mezclar BCAA con EAA ni con glutamina en una sola lista decorativa. Cada familia va a tener su lectura: dosis, precio y si vale la pena al lado de la proteína que ya estás tomando.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
