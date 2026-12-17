export function articlePath(kind: "noticia" | "resena", slug: string) {
  return kind === "noticia" ? `/noticias/${slug}` : `/resenas/${slug}`;
}
