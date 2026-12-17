import { z } from "zod";

export const categoryIcons = [
  "creatina",
  "proteina",
  "peso",
  "amino",
  "pre",
  "vitamina",
] as const;

export type CategoryIconName = (typeof categoryIcons)[number];

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

const baseFields = {
  title: z.string().min(1),
  description: z.string().min(1),
  draft: z.boolean(),
  placeholder: z.boolean(),
  updated: date,
};

export const categorySchema = z.object({
  ...baseFields,
  order: z.number().int(),
  icon: z.enum(categoryIcons),
});

export const articleSchema = z.object({
  ...baseFields,
  date,
  order: z.number().int(),
  kind: z.enum(["noticia", "resena"]),
  featured: z.boolean(),
});

export const brandSchema = z.object({
  ...baseFields,
  order: z.number().int(),
});

export const guideSchema = z.object({
  ...baseFields,
  order: z.number().int(),
});

export const pageSchema = z.object(baseFields);

export type CategoryFrontmatter = z.infer<typeof categorySchema>;
export type ArticleFrontmatter = z.infer<typeof articleSchema>;
export type BrandFrontmatter = z.infer<typeof brandSchema>;
export type GuideFrontmatter = z.infer<typeof guideSchema>;
export type PageFrontmatter = z.infer<typeof pageSchema>;

export type Entry<T> = T & { slug: string; body: string };
