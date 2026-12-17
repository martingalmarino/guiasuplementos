import type { Metadata } from "next";
import { site } from "@/lib/site";

export type Crumb = { label: string; href: string };

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = new URL(path, site.url).toString();
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      locale: site.ogLocale,
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function homeJsonLd() {
  const organizationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        url: site.url,
        description: site.description,
        areaServed: "AR",
        inLanguage: site.locale,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: site.name,
        url: site.url,
        description: site.description,
        inLanguage: site.locale,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, site.url).toString(),
    })),
  };
}

export function withHome(items: Crumb[]): Crumb[] {
  return [{ label: "Inicio", href: "/" }, ...items];
}
