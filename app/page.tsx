import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${site.name}: guía independiente de suplementos en Argentina`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <HomePage />
    </>
  );
}
