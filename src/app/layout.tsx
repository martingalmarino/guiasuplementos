import { Footer } from "@/components/footer";
import { HeaderFallback, SiteHeader } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/config/site";
import { categories } from "@/data/categories";
import { featuredBrands } from "@/data/brands";
import { guides } from "@/data/guides";
import { searchItems } from "@/data/search";
import { siteJsonLd } from "@/lib/seo";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const title = `${site.name} — Guías de suplementos en Argentina`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "salud",
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.language} className={`${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd()} />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-sm focus:bg-ink focus:px-4 focus:text-sm focus:font-medium focus:text-on-footer"
        >
          Saltar al contenido
        </a>
        <Suspense fallback={<HeaderFallback />}>
          <SiteHeader
            items={searchItems}
            categories={categories.map((category) => ({
              href: `/suplementos/${category.slug}`,
              label: category.name,
              detail: category.subtitle,
            }))}
            brands={featuredBrands.map((brand) => ({
              href: `/marcas/${brand.slug}`,
              label: brand.name,
              detail: brand.focus,
            }))}
            guides={guides.map((guide) => ({
              href: `/guias/${guide.slug}`,
              label: guide.title,
              detail: guide.showEditionYear === false ? guide.category : `${guide.category} · ${guide.year}`,
            }))}
          />
        </Suspense>
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
