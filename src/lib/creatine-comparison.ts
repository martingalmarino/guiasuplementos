import { brands } from "@/data/brands";
import type { GuideComparisonTableProps, SellerKind } from "@/components/guide-comparison-table";
import {
  creatineGuideDoc,
  creatineListingUrls,
  creatineRanking,
  plainGuideText,
  type CreatineGuideDoc,
} from "@/lib/creatine-guide-doc";

const LOGOS: Record<string, { slug: string; framed?: "dark" }> = {
  "pulver-creatina-performance-300-g": { slug: "pulver" },
  "hochsport-creatina-monohidrato-profesional-series-300-g": { slug: "hochsport" },
  "star-nutrition-creatina-monohidratada-doypack-300-g": { slug: "star-nutrition" },
  "gold-nutrition-creatina-monohidrato-black-line-300-g": { slug: "gold-nutrition" },
  "nutremax-creatina-energia-300-g": { slug: "nutremax" },
  "ena-sport-creatina-micronizada-doypack-300-g": { slug: "ena-sport" },
  "optimum-nutrition-micronized-creatine-300-g": { slug: "optimum-nutrition" },
  "mervick-lab-creatina-monohidrato-300-g": { slug: "mervick-lab" },
  "ultra-tech-creatina-monohidratada-classic-300-g": { slug: "ultratech", framed: "dark" },
  "universal-nutrition-creatina-100-pura-300-g": { slug: "universal-nutrition" },
};

function parseArs(text: string) {
  const token = text.replace(/\*/g, "").match(/\d[\d.]*(?:,\d+)?/)?.[0];
  if (!token) throw new Error(`Guía de creatinas: no hay monto en «${text}»`);
  if (token.includes(",")) return Number(token.replace(/\./g, "").replace(",", "."));
  if (/^\d{1,3}(\.\d{3})+$/.test(token)) return Number(token.replace(/\./g, ""));
  return Number(token);
}

function parseSeller(cell: string): { seller: string; sellerKind?: SellerKind; sellerKindLabel?: string } {
  const text = plainGuideText(cell).replace(/\s+/g, " ").trim();
  const option = text.match(/^(.*)\s+\(opción Tienda oficial\)$/i);
  if (option?.[1]) {
    return { seller: option[1].trim(), sellerKind: "opcion-oficial", sellerKindLabel: "Opción tienda oficial" };
  }
  const officialReseller = text.match(/^Tienda oficial\s+(.*)\s+\(revendedor\)$/i);
  if (officialReseller?.[1]) {
    return {
      seller: officialReseller[1].trim(),
      sellerKind: "oficial-revendedor",
      sellerKindLabel: "Tienda oficial · revendedor",
    };
  }
  const reseller = text.match(/^(.*)\s+\(revendedor\)$/i);
  if (reseller?.[1]) {
    return { seller: reseller[1].trim(), sellerKind: "revendedor", sellerKindLabel: "Revendedor" };
  }
  const official = text.match(/^Tienda oficial\s+(.+)$/i);
  if (official?.[1]) {
    return { seller: official[1].trim(), sellerKind: "oficial", sellerKindLabel: "Tienda oficial" };
  }
  return { seller: text };
}

function buildCreatineComparison(doc: CreatineGuideDoc): GuideComparisonTableProps {
  const table = doc.sections
    .flatMap((section) => section.blocks)
    .find((block) => block.type === "table" && block.head[0] === "Orden por costo por 5 g");
  if (!table || table.type !== "table" || table.rows.length !== creatineRanking.length) {
    throw new Error("Guía de creatinas: la tabla comparativa no tiene las 10 filas");
  }

  const rows = table.rows.map((row, index) => {
    const item = creatineRanking[index];
    const listing = creatineListingUrls[index];
    if (!item || !listing) throw new Error("Guía de creatinas: fila sin ancla o sin URL");
    const productCell = plainGuideText(row[1] ?? "");
    const splitAt = productCell.indexOf(" · ");
    const product = splitAt === -1 ? productCell : productCell.slice(0, splitAt);
    const presentation = splitAt === -1 ? "" : productCell.slice(splitAt + 3);
    const ficha = /\(#([^)]+)\)/.exec(row[6] ?? "");
    if (ficha?.[1] !== item.id) throw new Error(`Guía de creatinas: la ficha de la fila ${index + 1} no coincide`);
    const seller = parseSeller(row[5] ?? "");
    const logoSpec = LOGOS[item.id];
    const brand = brands.find((entry) => entry.slug === logoSpec?.slug);
    if (!brand?.logo) throw new Error(`Guía de creatinas: falta el logo de ${item.id}`);
    const cost = plainGuideText(row[3] ?? "");
    return {
      id: item.id,
      rank: index + 1,
      brand: brand.name,
      product,
      presentation,
      logo: {
        src: brand.logo,
        width: brand.logoWidth,
        height: brand.logoHeight,
        framed: logoSpec?.framed,
      },
      values: {
        price: plainGuideText(row[2] ?? ""),
        per5: cost,
        per30: plainGuideText(row[4] ?? ""),
      },
      highlightAmount: parseArs(cost),
      seller: seller.seller,
      sellerKind: seller.sellerKind,
      sellerKindLabel: seller.sellerKindLabel,
      fichaHref: `#${item.id}`,
      mercadoLibreHref: listing,
      best: index === 0,
    };
  });

  const ena = rows.find((row) => row.id.startsWith("ena-sport"));
  if (!ena || ena.seller !== "ENA SPORT por DisFit" || ena.sellerKind) {
    throw new Error("Guía de creatinas: ENA no declara tipo de vendedor y no debe llevar chip");
  }

  return {
    kicker: "Tabla comparativa",
    caption: "Creatinas monohidrato de 300 g en Mercado Libre, ordenadas por costo por 5 g",
    summary: `${rows.length} productos · 1 referencia por marca`,
    columns: [
      { key: "price", label: "Precio\ndel envase" },
      { key: "per5", label: "Costo por 5 g", note: "Métrica principal" },
      { key: "per30", label: "Costo de 30\ndosis", unit: "de 5 g (150 g)" },
    ],
    highlightMetricKey: "per5",
    highlightSort: "ascending",
    rows,
    bestRowBadge: "Menor costo por 5 g",
    legend: [
      { kind: "bar", label: "Barra: costo por 5 g relativo al más alto de la tabla" },
      { kind: "oficial", label: "Tienda oficial de la marca u otra tienda oficial" },
      { kind: "opcion-oficial", label: "La publicación ofrece la tienda oficial" },
      { kind: "revendedor", label: "" },
    ],
    updatedNote: "Precios actualizados el 18/12/2026. Mercado Libre Argentina. Actualizamos la comparación una vez por mes.",
    orderDisclaimer: "Ese orden mide precio, no calidad ni eficacia.",
    footnotes: [
      "«Menor costo por 5 g» indica solo el precio más bajo por 5 g de esta tabla.",
      "Usamos 5 g de creatina monohidrato como unidad para comparar precios entre envases. No es una indicación de cuánto tenés que tomar.",
    ],
  };
}

export const creatineComparison = buildCreatineComparison(creatineGuideDoc);
