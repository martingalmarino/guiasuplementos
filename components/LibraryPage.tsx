import { notFound } from "next/navigation";
import { EntryPage } from "@/components/EntryPage";
import { getPage, isHiddenFromIndex } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";
import { libraryPage } from "@/lib/site";

export function libraryMetadata(slug: string) {
  const page = getPage(slug);
  const nav = libraryPage(slug);
  if (!page || !nav) {
    return pageMetadata({
      title: "Página no encontrada",
      description: "Ese enlace no está en la guía.",
      path: "/",
      noindex: true,
    });
  }

  return pageMetadata({
    title: page.title,
    description: page.description,
    path: nav.href,
    noindex: isHiddenFromIndex(page),
  });
}

export function LibraryView({ slug }: { slug: string }) {
  const page = getPage(slug);
  const nav = libraryPage(slug);
  if (!page || !nav) notFound();

  return (
    <EntryPage
      title={page.title}
      description={page.description}
      body={page.body}
      placeholder={page.placeholder}
      date={page.updated}
      crumbs={withHome([{ label: nav.label, href: nav.href }])}
    />
  );
}
