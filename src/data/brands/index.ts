import type { Brand, BrandTone } from "@/data/types";
import { starNutrition } from "@/data/brands/star-nutrition";
import { enaSport } from "@/data/brands/ena-sport";
import { gentech } from "@/data/brands/gentech";
import { pulver } from "@/data/brands/pulver";
import { goldNutrition } from "@/data/brands/gold-nutrition";
import { optimumNutrition } from "@/data/brands/optimum-nutrition";
import { bsn } from "@/data/brands/bsn";
import { nutremax } from "@/data/brands/nutremax";
import { mervickLab } from "@/data/brands/mervick-lab";
import { ultratech } from "@/data/brands/ultratech";
import { universalNutrition } from "@/data/brands/universal-nutrition";
import { xtrenght } from "@/data/brands/xtrenght";
import { hochsport } from "@/data/brands/hochsport";
import { eudaplen } from "@/data/brands/eudaplen";

export const brandToneClass: Record<BrandTone, string> = {
  ink: "bg-ink text-on-footer",
  forest: "bg-badge text-on-badge",
  clay: "bg-link text-on-footer",
  olive: "bg-footer text-on-footer",
};

export const brands: Brand[] = [
  starNutrition,
  enaSport,
  gentech,
  pulver,
  goldNutrition,
  optimumNutrition,
  bsn,
  nutremax,
  mervickLab,
  ultratech,
  universalNutrition,
  xtrenght,
  hochsport,
  eudaplen,
];

export const featuredBrands = brands.filter((brand) => brand.featured);

export function getBrand(slug: string) {
  return brands.find((brand) => brand.slug === slug);
}
