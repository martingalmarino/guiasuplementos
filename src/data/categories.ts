import { aminoacidos } from "@/data/categories/aminoacidos";
import { creatinas } from "@/data/categories/creatinas";
import { ganadorDePeso } from "@/data/categories/ganador-de-peso";
import { preEntrenos } from "@/data/categories/pre-entrenos";
import { proteinas } from "@/data/categories/proteinas";
import { vitaminas } from "@/data/categories/vitaminas";
import type { Category } from "@/data/types";

export const categories: Category[] = [
  creatinas,
  proteinas,
  ganadorDePeso,
  aminoacidos,
  preEntrenos,
  vitaminas,
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
