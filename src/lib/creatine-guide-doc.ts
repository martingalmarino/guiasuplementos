import { creatineGuideMarkdown } from "@/data/guides/creatine-guide-markdown";
import type { ArticleImage, Guide } from "@/data/types";
import { headingId } from "@/lib/format";
import { site } from "@/config/site";

export const CREATINE_GUIDE_SLUG = "mejores-creatinas-argentina";

export const creatineRanking = [
  { position: 1, name: "Pulver Creatina Performance 300 g", id: "pulver-creatina-performance-300-g" },
  {
    position: 2,
    name: "HochSport Creatina Monohidrato Profesional Series 300 g",
    id: "hochsport-creatina-monohidrato-profesional-series-300-g",
  },
  {
    position: 3,
    name: "Star Nutrition Creatina Monohidratada Doypack 300 g",
    id: "star-nutrition-creatina-monohidratada-doypack-300-g",
  },
  {
    position: 4,
    name: "Gold Nutrition Creatina Monohidrato Black Line 300 g",
    id: "gold-nutrition-creatina-monohidrato-black-line-300-g",
  },
  { position: 5, name: "Nutremax Creatina Energía 300 g", id: "nutremax-creatina-energia-300-g" },
  {
    position: 6,
    name: "ENA Sport Creatina Micronizada Doypack 300 g",
    id: "ena-sport-creatina-micronizada-doypack-300-g",
  },
  {
    position: 7,
    name: "Optimum Nutrition Micronized Creatine 300 g",
    id: "optimum-nutrition-micronized-creatine-300-g",
  },
  { position: 8, name: "Mervick Lab Creatina Monohidrato 300 g", id: "mervick-lab-creatina-monohidrato-300-g" },
  {
    position: 9,
    name: "Ultra Tech Creatina Monohidratada Classic 300 g",
    id: "ultra-tech-creatina-monohidratada-classic-300-g",
  },
  {
    position: 10,
    name: "Universal Nutrition Creatina 100% Pura 300 g",
    id: "universal-nutrition-creatina-100-pura-300-g",
  },
] as const;

export const creatineListingUrls = [
  "https://www.mercadolibre.com.ar/creatina-pulver-performance-en-polvo-sin-sabor-x-300g/p/MLA27308085",
  "https://www.mercadolibre.com.ar/creatina-monohidrato-hochsport-profesional-series-en-polvo-sin-sabor-x-300g/p/MLA21684537",
  "https://www.mercadolibre.com.ar/star-nutrition-creatina-monohidratada-100-pura-300-g-doypack-60-servicios/p/MLA36978779",
  "https://www.mercadolibre.com.ar/creatina-monohidrato-gold-nutrition-black-line-300g-60-serv/up/MLAU4121223207",
  "https://www.mercadolibre.com.ar/creatina-nutremax-energia-en-polvo-sin-sabor-x-300g/p/MLA66154229",
  "https://www.mercadolibre.com.ar/creatina-micronizada-ena-sport-doypack-300-g/p/MLA18907230",
  "https://www.mercadolibre.com.ar/creatina-monohidratada-optimum-nutrition-micronizada-en-polvo-sin-sabor-x-300g/p/MLA18958233",
  "https://www.mercadolibre.com.ar/mervick-lab-creatina-monohidrato-300gscoop-legend-nutrition/up/MLAU3697643900",
  "https://www.mercadolibre.com.ar/creatina-monohidratada-ultra-tech-classic-en-polvo-sin-sabor-x-300g/p/MLA18614895",
  "https://www.mercadolibre.com.ar/creatina-100-pura-en-polvo-300-g-universal-nutrition-con-scoop-sin-sabor/p/MLA63227105",
] as const;

const PRICES = [
  "$21.000",
  "$21.732",
  "$25.099",
  "$25.344,90",
  "$27.000",
  "$30.000",
  "$30.632",
  "$31.643,10",
  "$34.037,08",
  "$38.080,80",
] as const;

const COSTS = [
  "$350,00",
  "$362,20",
  "$418,32",
  "$422,42",
  "$450,00",
  "$500,00",
  "$510,53",
  "$527,39",
  "$567,28",
  "$634,68",
] as const;

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "h3"; text: string; id: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type GuideSection = {
  heading: string;
  id: string;
  blocks: GuideBlock[];
};

export type CreatineFaq = { question: string; answer: string };

export type CreatineGuideDoc = {
  byline: string;
  answer: string;
  affiliateNotice: string;
  sections: GuideSection[];
  faqs: CreatineFaq[];
};

function assertGuide(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Guía de creatinas: ${message}`);
}

function autolink(text: string) {
  return text
    .split(/(\[[^\]]+\]\([^)\s]+\))/g)
    .map((part, index) => {
      if (index % 2 === 1) return part;
      return part.replace(/(^|\s)(https?:\/\/[^\s)]+)/g, (_full, pre: string, url: string) => {
        const clean = url.replace(/[.,;:]+$/g, "");
        return `${pre}[${clean}](${clean})${url.slice(clean.length)}`;
      });
    })
    .join("");
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isSeparator(cells: string[]) {
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isSpecial(line: string) {
  return (
    line.startsWith("#") ||
    line.startsWith("|") ||
    line.startsWith(">") ||
    line.startsWith("- ") ||
    /^\d+\.\s/.test(line) ||
    line === "---" ||
    /^<!--.*-->$/.test(line)
  );
}

function faqsFrom(section: GuideSection | undefined): CreatineFaq[] {
  if (!section) return [];
  const faqs: CreatineFaq[] = [];
  for (let index = 0; index < section.blocks.length; index += 1) {
    const block = section.blocks[index];
    if (!block || block.type !== "h3") continue;
    const parts: string[] = [];
    let cursor = index + 1;
    while (cursor < section.blocks.length && section.blocks[cursor]?.type === "p") {
      const paragraph = section.blocks[cursor];
      if (paragraph && paragraph.type === "p") parts.push(paragraph.text);
      cursor += 1;
    }
    faqs.push({ question: block.text, answer: parts.join(" ") });
  }
  return faqs;
}

function parseCreatineGuide(markdown: string): CreatineGuideDoc {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const sections: GuideSection[] = [];
  const answerParts: string[] = [];
  let byline = "";
  let affiliateNotice = "";
  let current: GuideSection | null = null;
  let index = 0;

  const push = (block: GuideBlock) => {
    if (!current) {
      if (block.type === "p") {
        const trimmed = block.text.trim();
        if (
          trimmed.startsWith("*") &&
          trimmed.endsWith("*") &&
          !trimmed.startsWith("**") &&
          trimmed.includes("Precios actualizados")
        ) {
          byline = trimmed.slice(1, -1).trim();
          return;
        }
        answerParts.push(block.text);
      }
      return;
    }
    current.blocks.push(block);
  };

  while (index < lines.length) {
    const trimmed = lines[index]?.trim() ?? "";
    if (!trimmed || trimmed === "---" || /^<!--.*-->$/.test(trimmed)) {
      index += 1;
      continue;
    }
    if (trimmed.startsWith("# ") && !trimmed.startsWith("## ")) {
      index += 1;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      const heading = trimmed.slice(3).trim();
      index += 1;
      if (heading.startsWith("Aviso de afiliados")) {
        while (index < lines.length && !(lines[index]?.trim() ?? "")) index += 1;
        const quote: string[] = [];
        while (index < lines.length && (lines[index]?.trim() ?? "").startsWith(">")) {
          quote.push((lines[index]?.trim() ?? "").replace(/^>\s?/, ""));
          index += 1;
        }
        affiliateNotice = quote.join(" ");
        continue;
      }
      current = { heading, id: headingId(heading), blocks: [] };
      sections.push(current);
      continue;
    }
    if (trimmed.startsWith("### ")) {
      const raw = trimmed.slice(4).trim();
      const match = /^(.*?)\s*\{#([^}]+)\}\s*$/.exec(raw);
      const text = (match?.[1] ?? raw).trim();
      const id = match?.[2] ?? headingId(text);
      push({ type: "h3", text, id });
      index += 1;
      continue;
    }
    if (trimmed.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && (lines[index]?.trim() ?? "").startsWith("|")) {
        tableLines.push(lines[index]?.trim() ?? "");
        index += 1;
      }
      const cells = tableLines.map(splitRow).filter((row) => !isSeparator(row));
      push({ type: "table", head: cells[0] ?? [], rows: cells.slice(1) });
      continue;
    }
    if (trimmed.startsWith("- ")) {
      const items: string[] = [];
      while (index < lines.length && (lines[index]?.trim() ?? "").startsWith("- ")) {
        items.push(autolink((lines[index]?.trim() ?? "").slice(2).trim()));
        index += 1;
      }
      push({ type: "ul", items });
      continue;
    }
    if (/^\d+\.\s/.test(trimmed)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s/.test(lines[index]?.trim() ?? "")) {
        items.push(autolink((lines[index]?.trim() ?? "").replace(/^\d+\.\s+/, "")));
        index += 1;
      }
      push({ type: "ol", items });
      continue;
    }
    const paragraph = [trimmed];
    index += 1;
    while (index < lines.length) {
      const next = lines[index]?.trim() ?? "";
      if (!next || isSpecial(next)) break;
      paragraph.push(next);
      index += 1;
    }
    push({ type: "p", text: autolink(paragraph.join(" ")) });
  }

  const faqSection = sections.find((section) => section.heading === "Preguntas frecuentes");
  return {
    byline,
    answer: answerParts.join("\n\n"),
    affiliateNotice,
    sections,
    faqs: faqsFrom(faqSection),
  };
}

function validate(doc: CreatineGuideDoc) {
  assertGuide(
    doc.byline ===
      "Precios actualizados el 18/12/2026 · [Equipo editorial de Guía Suplementos](/metodologia)",
    "la línea de fecha no coincide",
  );
  assertGuide(
    doc.affiliateNotice ===
      "Algunos enlaces a Mercado Libre pueden ser de afiliado. Si comprás desde esos enlaces, el portal puede recibir una comisión sin costo extra para vos. Los precios cambian seguido: revisá el precio, el stock y el vendedor en la publicación antes de comprar.",
    "el aviso de afiliados no es el de la guía",
  );
  assertGuide(
    !doc.sections.some((section) => section.heading.startsWith("Aviso de afiliados")),
    "el H2 del aviso de afiliados no debe renderizarse",
  );
  assertGuide(doc.answer.includes("Pulver Performance 300 g") && doc.answer.includes("$350,00"), "falta el bloque de respuesta");
  assertGuide(doc.faqs.length === 7, `se esperaban 7 preguntas y hay ${doc.faqs.length}`);
  assertGuide(
    doc.faqs.every((item) => !/\[\d+\]/.test(item.answer)),
    "las FAQ no pueden llevar citas [n]",
  );

  const table = doc.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === "table" && block.head[0] === "Orden por costo por 5 g");
  assertGuide(table && table.type === "table" && table.rows.length === 10, "la tabla principal no tiene 10 filas");
  if (!table || table.type !== "table") return;

  table.rows.forEach((row, index) => {
    const item = creatineRanking[index];
    const price = PRICES[index];
    const cost = COSTS[index];
    const url = creatineListingUrls[index];
    assertGuide(item && price && cost && url, "faltan datos de control de la fila");
    assertGuide(row[2]?.includes(price) === true, `precio distinto en la fila ${index + 1}`);
    assertGuide(row[3]?.includes(cost) === true, `costo por 5 g distinto en la fila ${index + 1}`);
    assertGuide(row[6]?.includes(`#${item.id}`) === true, `la ficha de la fila ${index + 1} no apunta al ancla`);
    assertGuide(creatineGuideMarkdown.includes(url), `falta la URL de Mercado Libre ${url}`);
  });

  const ids = new Set(
    doc.sections.flatMap((section) => section.blocks.flatMap((block) => (block.type === "h3" ? [block.id] : []))),
  );
  for (const item of creatineRanking) {
    assertGuide(ids.has(item.id), `falta la ficha #${item.id}`);
  }

  const flat = JSON.stringify(doc);
  assertGuide(
    flat.includes("Uno de los costos por 5 g más altos de la tabla: solo Universal Nutrition es más cara"),
    "falta el texto nuevo de Ultra Tech",
  );
  assertGuide(
    flat.includes("El mayor costo por 5 g de la tabla; en las marcas importadas conviene revisar bien el envase y el rótulo"),
    "la ficha de Universal cambió el texto de costo",
  );
  assertGuide(
    (flat.match(/El mayor costo por 5 g de la tabla/g) ?? []).length === 1,
    "«El mayor costo por 5 g de la tabla» tiene que quedar solo en Universal",
  );
  const method = doc.sections.find((section) => section.heading === "¿Cómo armamos esta comparación?");
  const methodText = JSON.stringify(method ?? {});
  assertGuide(
    methodText.includes(
      "**Fecha:** 18 de diciembre de 2026. Precios de Mercado Libre Argentina, orden «Más relevantes». Actualizamos la comparación una vez por mes.",
    ),
    "falta la fecha mensual de la comparación",
  );
  assertGuide(!flat.includes(" ART"), "la guía no debe mencionar horarios ART");
  assertGuide(!flat.includes("código postal"), "la guía no debe mencionar el código postal");
}

export const creatineGuideDoc = parseCreatineGuide(creatineGuideMarkdown);
validate(creatineGuideDoc);

export function plainGuideText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/(?<!\*)\*(?!\*)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function creatineGuideJsonLd(guide: Guide, crumbs: { name: string; path: string }[]) {
  assertGuide(guide.image, "la guía publicada necesita imagen");
  assertGuide(guide.seoDescription, "la guía publicada necesita descripción");
  const path = `/guias/${guide.slug}`;
  const url = `${site.url}${path}`;
  const image: ArticleImage = guide.image;
  const graph = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: guide.title,
      description: guide.seoDescription,
      inLanguage: site.language,
      datePublished: editorialStamp(guide.updated),
      dateModified: editorialStamp(guide.updated),
      mainEntityOfPage: url,
      image: {
        "@type": "ImageObject",
        url: `${site.url}${image.src}`,
        width: image.width,
        height: image.height,
        caption: image.alt,
        creditText: image.credit.replace(/^Foto:\s*/, ""),
        license: image.licenseUrl,
        acquireLicensePage: image.creditUrl,
      },
      author: {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: `${site.url}/metodologia`,
      },
      publisher: { "@id": `${site.url}/#organization` },
      isPartOf: { "@id": `${site.url}/#website` },
    },
    {
      "@type": "ItemList",
      "@id": `${url}#ranking`,
      name: "Creatinas ordenadas por costo por 5 g",
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: creatineRanking.length,
      itemListElement: creatineRanking.map((item) => ({
        "@type": "ListItem",
        position: item.position,
        name: item.name,
        url: `${url}#${item.id}`,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: creatineGuideDoc.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: plainGuideText(item.answer),
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: `${site.url}${crumb.path}`,
      })),
    },
  ];

  const serialized = JSON.stringify(graph);
  assertGuide(!serialized.includes('"@type":"Product"'), "el schema no puede tipar Product");
  assertGuide((serialized.match(/"@type":"BreadcrumbList"/g) ?? []).length === 1, "tiene que haber un solo BreadcrumbList");

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function editorialStamp(isoDate: string) {
  return `${isoDate}T09:00:00-03:00`;
}
