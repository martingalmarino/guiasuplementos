import type { Article, ArticleImage } from "@/data/types";
import type { Metadata } from "next";
import { site } from "@/config/site";

/** Hora editorial fija en ART (UTC−3), la que pide el bloque de schema. */
export function editorialDateTime(isoDate: string) {
  return `${isoDate}T09:00:00-03:00`;
}

export function articlePageMetadata(article: Article): Metadata {
  const path = `/articulos/${article.slug}`;
  const title = article.seoTitle;
  const description = article.seoDescription;
  const image = article.image;
  const images = image
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: site.locale,
      siteName: site.name,
      type: "article",
      publishedTime: editorialDateTime(article.date),
      modifiedTime: editorialDateTime(article.updated),
      section: article.category,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: site.locale,
      siteName: site.name,
      type: "article",
    },
  };
}

export function publishedGuideMetadata({
  slug,
  seoTitle,
  seoDescription,
  updated,
  category,
  image,
}: {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  updated: string;
  category: string;
  image: ArticleImage;
}): Metadata {
  const path = `/guias/${slug}`;
  const images = [{ url: image.src, width: image.width, height: image.height, alt: image.alt }];
  return {
    title: { absolute: seoTitle },
    description: seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: path,
      locale: site.locale,
      siteName: site.name,
      type: "article",
      publishedTime: editorialDateTime(updated),
      modifiedTime: editorialDateTime(updated),
      section: category,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images,
    },
  };
}

export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/mark.svg`,
        description: site.description,
        areaServed: { "@type": "Country", name: site.country },
        knowsLanguage: site.language,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        url: site.url,
        inLanguage: site.language,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.url}/buscar?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function articleJsonLd({
  path,
  title,
  description,
  date,
}: {
  path: string;
  title: string;
  description: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: site.language,
    mainEntityOfPage: `${site.url}${path}`,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function editorialArticleJsonLd(article: Article) {
  const path = `/articulos/${article.slug}`;
  const url = `${site.url}${path}`;
  const image = article.image;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.seoDescription,
        inLanguage: site.language,
        datePublished: editorialDateTime(article.date),
        dateModified: editorialDateTime(article.updated),
        mainEntityOfPage: url,
        ...(image
          ? {
              image: {
                "@type": "ImageObject",
                url: `${site.url}${image.src}`,
                width: image.width,
                height: image.height,
                caption: image.alt,
                creditText: image.credit.replace(/^Foto:\s*/, "").replace(/ en Unsplash$/, " / Unsplash"),
                license: image.licenseUrl,
                acquireLicensePage: image.creditUrl,
              },
            }
          : {}),
        author: {
          "@type": "Organization",
          "@id": `${site.url}/#organization`,
          name: site.name,
          url: `${site.url}/metodologia`,
        },
        publisher: { "@id": `${site.url}/#organization` },
        articleSection: article.category,
        isPartOf: { "@id": `${site.url}/#website` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: article.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: plainText(item.answer),
          },
        })),
      },
    ],
  };
}

function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/(?<!\*)\*(?!\*)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  };
}
