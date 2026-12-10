/**
 * Datos globales del sitio para SEO (canonical, hreflang, Open Graph, JSON-LD,
 * sitemap). Un único sitio de verdad: no repetir el dominio en otros archivos.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://navytiers.com").replace(/\/$/, "");
export const SITE_NAME = "Navy";
export const DISCORD_URL = "https://discord.gg/navyy";

export const LOCALES = ["es", "en", "pt"] as const;
export type SiteLocale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: SiteLocale = "es";

/** Locale de Open Graph e `inLanguage` de schema.org por idioma de la web. */
export const OG_LOCALE: Record<SiteLocale, string> = { es: "es_ES", en: "en_US", pt: "pt_BR" };
export const LANGUAGE_TAG: Record<SiteLocale, string> = { es: "es", en: "en", pt: "pt-BR" };

export const OG_IMAGE = { path: "/images/og-image-1200x630.jpg", width: 1200, height: 630 } as const;
export const LOGO_PATH = "/images/logo.webp";

export const isSiteLocale = (value: string | undefined): value is SiteLocale =>
    LOCALES.includes(value as SiteLocale);

/** URL absoluta de una ruta en un idioma: `es` sin prefijo, el resto con `/en`, `/pt`. */
export const localizedUrl = (path: string, locale: SiteLocale): string => {
    const clean = path === "/" ? "" : path;
    const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
    // El home en el idioma por defecto es la raíz del dominio, con su barra.
    return `${SITE_URL}${prefix}${clean}` === SITE_URL ? `${SITE_URL}/` : `${SITE_URL}${prefix}${clean}`;
};

export const absoluteUrl = (path: string): string => (path.startsWith("http") ? path : `${SITE_URL}${path}`);
