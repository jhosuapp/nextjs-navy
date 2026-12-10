import { DEFAULT_LOCALE, LOCALES, localizedUrl } from "@/shared/constants/site";
import { TERMS_VERSION } from "@/shared/constants/legal";
import { paths } from "@/shared/constants/routes";

type SitemapEntry = {
    path: string;
    priority: number;
    changefreq: "daily" | "weekly" | "monthly" | "yearly";
    /** Fecha fija (textos legales) o `true` = cambia con los datos, se usa hoy. */
    lastmod?: string | true;
};

/** Rutas públicas indexables. El panel admin, la API y el 404 no van aquí. */
export const SITEMAP_ENTRIES: SitemapEntry[] = [
    { path: paths.home, priority: 1.0, changefreq: "daily", lastmod: true },
    { path: paths.tierlist, priority: 0.9, changefreq: "daily", lastmod: true },
    { path: paths.topTesters, priority: 0.8, changefreq: "daily", lastmod: true },
    { path: paths.staff, priority: 0.7, changefreq: "weekly", lastmod: true },
    { path: paths.bans, priority: 0.6, changefreq: "daily", lastmod: true },
    { path: paths.applications, priority: 0.6, changefreq: "monthly" },
    { path: paths.tyc, priority: 0.3, changefreq: "yearly", lastmod: TERMS_VERSION },
    { path: paths.pdp, priority: 0.3, changefreq: "yearly", lastmod: TERMS_VERSION },
];

const escapeXml = (value: string): string =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Sitemap con una `<url>` por ruta e idioma y sus alternates hreflang (+ x-default). */
export const buildSitemapXml = (now: Date = new Date()): string => {
    const today = now.toISOString().slice(0, 10);

    const urls = SITEMAP_ENTRIES.flatMap((entry) => {
        const alternates = [
            ...LOCALES.map((lang) =>
                `    <xhtml:link rel="alternate" hreflang="${lang}" href="${escapeXml(localizedUrl(entry.path, lang))}" />`
            ),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(localizedUrl(entry.path, DEFAULT_LOCALE))}" />`,
        ].join("\n");
        const lastmod = entry.lastmod === true ? today : entry.lastmod;

        return LOCALES.map((locale) => [
            "  <url>",
            `    <loc>${escapeXml(localizedUrl(entry.path, locale))}</loc>`,
            alternates,
            ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
            `    <changefreq>${entry.changefreq}</changefreq>`,
            `    <priority>${entry.priority.toFixed(1)}</priority>`,
            "  </url>",
        ].join("\n"));
    });

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...urls,
        "</urlset>",
        "",
    ].join("\n");
};
