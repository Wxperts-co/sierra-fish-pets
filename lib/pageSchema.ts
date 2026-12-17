import {
  CANONICAL_ORG_ID,
  CANONICAL_WEBSITE_ID,
  WXPERTS_CREATOR,
  WXPERTS_MAINTAINER,
} from "./organizationSchema";

export interface InnerPageSchemaInput {
  url: string;
  name: string;
  description: string;
  pageType?: string | string[];
  breadcrumbs: { name: string; item: string }[];
  abstract: string;
  keywords: string[];
  about: Array<{
    "@type": string;
    name: string;
    description?: string;
  }>;
  definedTerms: string[];
  extraMentions?: Array<{ "@type": string; name: string }>;
  extraGraphNodes?: Record<string, any>[];
}

export function buildInnerPageSchema({
  url,
  name,
  description,
  pageType = "WebPage",
  breadcrumbs,
  abstract,
  keywords,
  about,
  definedTerms,
  extraMentions = [],
  extraGraphNodes = [],
}: InnerPageSchemaInput) {
  const breadcrumbId = `${url}#breadcrumb`;
  const webpageId = `${url}#webpage`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": webpageId,
        url,
        name,
        description,
        about,
        abstract,
        keywords,
        mentions: [
          { "@type": "Organization", name: "Sierra Fish & Pets" },
          ...definedTerms.map((term) => ({
            "@type": "DefinedTerm",
            name: term,
          })),
          ...extraMentions,
          { "@type": "City", name: "Renton" },
          { "@type": "AdministrativeArea", name: "Washington" },
        ],
        isPartOf: { "@id": CANONICAL_WEBSITE_ID },
        publisher: { "@id": CANONICAL_ORG_ID },
        creator: WXPERTS_CREATOR,
        maintainer: WXPERTS_MAINTAINER,
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": CANONICAL_ORG_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.item,
        })),
      },
      ...extraGraphNodes,
    ],
  };
}
