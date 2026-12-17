import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { MdxContent } from "@/components/MdxContent";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";

export function EntryPage({
  title,
  description,
  body,
  placeholder,
  date,
  crumbs,
}: {
  title: string;
  description: string;
  body: string;
  placeholder: boolean;
  date: string;
  crumbs: Crumb[];
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ContentPage
        title={title}
        description={description}
        crumbs={crumbs}
        placeholder={placeholder}
        date={date}
      >
        <MdxContent source={body} />
      </ContentPage>
    </>
  );
}
