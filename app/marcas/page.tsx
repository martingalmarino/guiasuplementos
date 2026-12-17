import { BrandCard } from "@/components/BrandCard";
import { ListingPage } from "@/components/ListingPage";
import { getBrands } from "@/lib/content";
import { pageMetadata, withHome } from "@/lib/seo";

const title = "Marcas de suplementos";
const description =
  "Directorio en texto, sin logos. Las fichas no incluyen datos verificados.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/marcas",
});

export default function Page() {
  const brands = getBrands();

  return (
    <ListingPage
      title={title}
      description={description}
      crumbs={withHome([{ label: "Marcas", href: "/marcas" }])}
    >
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {brands.map((brand) => (
          <li key={brand.slug}>
            <BrandCard
              href={`/marcas/${brand.slug}`}
              name={brand.title}
              placeholder={brand.placeholder}
            />
          </li>
        ))}
      </ul>
    </ListingPage>
  );
}
