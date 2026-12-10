import {
    DISCORD_URL,
    LANGUAGE_TAG,
    LOGO_PATH,
    OG_IMAGE,
    SITE_NAME,
    SITE_URL,
    absoluteUrl,
    localizedUrl,
    type SiteLocale,
} from "@/shared/constants/site";

/**
 * Builders de datos estructurados (schema.org) que se emiten como un único
 * `@graph` por página. Los nodos se enlazan por `@id`, como recomienda Google.
 */
export type JsonLdNode = { "@type": string; "@id"?: string } & Record<string, unknown>;

export type Breadcrumb = { name: string; path: string };

export type FaqItem = { question: string; answer: string };

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const organizationLd = (description: string): JsonLdNode => ({
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "Navy Tiers",
    url: `${SITE_URL}/`,
    logo: { "@type": "ImageObject", url: absoluteUrl(LOGO_PATH), width: 782, height: 782 },
    image: absoluteUrl(OG_IMAGE.path),
    description,
    sameAs: [DISCORD_URL],
    knowsAbout: ["Minecraft PvP", "Minecraft tier list", "Sword PvP", "Netherite PvP", "Crystal PvP", "Diamond PvP"],
});

export const websiteLd = (locale: SiteLocale, description: string): JsonLdNode => ({
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: "Navy Tiers",
    url: `${SITE_URL}/`,
    description,
    inLanguage: LANGUAGE_TAG[locale],
    publisher: { "@id": ORGANIZATION_ID },
});

export const breadcrumbLd = (items: Breadcrumb[], locale: SiteLocale, pageUrl: string): JsonLdNode => ({
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: localizedUrl(item.path, locale),
    })),
});

export const webPageLd = (
    { name, description, url, locale, hasBreadcrumb }:
    { name: string; description: string; url: string; locale: SiteLocale; hasBreadcrumb: boolean }
): JsonLdNode => ({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: LANGUAGE_TAG[locale],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(OG_IMAGE.path), width: OG_IMAGE.width, height: OG_IMAGE.height },
    ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
});

export const faqPageLd = (faqs: FaqItem[], pageUrl: string, locale: SiteLocale): JsonLdNode => ({
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: LANGUAGE_TAG[locale],
    mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
});

/** Serializa el grafo escapando `<` para que el texto no pueda cerrar el `<script>`. */
export const serializeGraph = (nodes: JsonLdNode[]): string =>
    JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
