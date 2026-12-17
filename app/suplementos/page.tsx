import { CategoryCard } from "@/components/CategoryCard";
import { ListingPage } from "@/components/ListingPage";
import { getCategories } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

const title = "Tipos de suplementos";
const description =
  "Seis entradas para organizar la guía. El texto de cada una sigue en borrador.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/suplementos",
});

export default function Page() {
  const categories = getCategories();

  return (
    <ListingPage
      title={title}
      description={description}
      crumbs={withHome([{ label: "Suplementos", href: "/suplementos" }])}
    >
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {categories.map((category) => (
          <li key={category.slug}>
            <CategoryCard
              href={`/suplementos/${category.slug}`}
              title={category.title}
              description={category.description}
              icon={category.icon}
            />
          </li>
        ))}
      </ul>
    </ListingPage>
  );
}
