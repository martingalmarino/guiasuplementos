import { GuideListItem } from "@/components/GuideListItem";
import { ListingPage } from "@/components/ListingPage";
import { getGuides } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

const title = "Guías de compra";
const description =
  "Cómo leer publicaciones de Mercado Libre. Sin precios y sin productos elegidos.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/guias-de-compra",
});

export default function Page() {
  const guides = getGuides();

  return (
    <ListingPage
      title={title}
      description={description}
      crumbs={withHome([{ label: "Guías de compra", href: "/guias-de-compra" }])}
    >
      <ul>
        {guides.map((guide, index) => (
          <li key={guide.slug}>
            <GuideListItem
              href={`/guias-de-compra/${guide.slug}`}
              index={index + 1}
              title={guide.title}
              description={guide.description}
            />
          </li>
        ))}
      </ul>
    </ListingPage>
  );
}
