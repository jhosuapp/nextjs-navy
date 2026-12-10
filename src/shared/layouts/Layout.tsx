import { ReactNode, useEffect } from "react";
import Head from "next/head";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { roboto } from "@/config/typography";
import { Footer, Header } from "@/shared/layouts";
import { useUserInteraction } from "@/shared/hooks/useUserInteraction";
import { useDataStatusStore } from "@/shared/stores/dataStatus.store";
import {
    DEFAULT_LOCALE,
    LOCALES,
    OG_IMAGE,
    OG_LOCALE,
    SITE_NAME,
    absoluteUrl,
    isSiteLocale,
    localizedUrl,
} from "@/shared/constants/site";
import {
    breadcrumbLd,
    organizationLd,
    serializeGraph,
    webPageLd,
    websiteLd,
    type Breadcrumb,
    type JsonLdNode,
} from "@/shared/seo/jsonLd";

const ChatBotView = dynamic(() => import('@/features/chat-bot/views/ChatBot.view').then(mod => mod.ChatBotView), { ssr: false } );
const FloatingDots = dynamic(() => import('@/shared/components/floating-dots/FloatingDots').then(mod => mod.FloatingDots), { ssr: false });
const Settings = dynamic(() => import('@/shared/components/settings/Settings').then(mod => mod.Settings), { ssr: false });
const Cursor = dynamic(() => import('@/shared/components/cursor/Cursor').then(mod => mod.Cursor), { ssr: false });

type Props = {
  children?: ReactNode;
  title: string;
  description: string;
  /** Ruta de la página sin idioma (`/tierlist`). Por defecto, el home. */
  url?: string;
  /** Ruta de la imagen para Open Graph/Twitter (1200×630). */
  image?: string;
  textPage: string;
  linkPage: string;
  enableBot?: boolean;
  hasNoIndex?: boolean;
  /** La página se generó con datos de ejemplo porque la base no respondió. */
  isFallback?: boolean;
  /** `<h1>` visualmente oculto para páginas cuyo diseño no tiene título visible. */
  heading?: string;
  /** Miga de la página; si se omite y no es el home, se genera Inicio › página. */
  breadcrumbs?: Breadcrumb[];
  /** Nodos de schema.org extra (p. ej. FAQPage) que se añaden al `@graph`. */
  jsonLd?: JsonLdNode[];
};


const Layout = ({ 
    children, 
    title, 
    description, 
    image = OG_IMAGE.path, 
    url = '/', 
    textPage, 
    linkPage,
    enableBot = true,
    hasNoIndex = false,
    isFallback,
    heading,
    breadcrumbs,
    jsonLd = [],
}: Props) => {
    const shouldLoadChat = useUserInteraction();
    const setFallback = useDataStatusStore(state => state.setFallback);
    const { locale: routerLocale } = useRouter();
    const { t } = useTranslation('common');
    const locale = isSiteLocale(routerLocale) ? routerLocale : DEFAULT_LOCALE;

    // Solo las páginas con datos de la base informan su origen; el resto no lo toca.
    useEffect(() => {
        if (isFallback !== undefined) setFallback(isFallback);
    }, [isFallback, setFallback]);

    const canonical = localizedUrl(url, locale);
    const imageUrl = absoluteUrl(image);
    const pageName = title.split(' | ')[0];
    const crumbs = breadcrumbs ?? (url === '/' ? [] : [{ name: t('nav.home'), path: '/' }, { name: pageName, path: url }]);
    const graph: JsonLdNode[] = [
        organizationLd(t('seo.organizationDescription')),
        websiteLd(locale, t('seo.homeMetaDescription')),
        webPageLd({ name: title, description, url: canonical, locale, hasBreadcrumb: crumbs.length > 0 }),
        ...(crumbs.length > 0 ? [breadcrumbLd(crumbs, locale, canonical)] : []),
        ...jsonLd,
    ];

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta charSet="utf-8" />
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
                <meta name="description" content={description} />
                <meta name="author" content={SITE_NAME} />
                <meta name="robots" content={hasNoIndex ? "noindex, follow" : "index, follow, max-image-preview:large"} />
                <meta name="theme-color" content="#1a151a" />

                {!hasNoIndex && (
                    <>
                        <link rel="canonical" href={canonical} />
                        {LOCALES.map((lang) => (
                            <link key={`hreflang-${lang}`} rel="alternate" hrefLang={lang} href={localizedUrl(url, lang)} />
                        ))}
                        <link key="hreflang-x-default" rel="alternate" hrefLang="x-default" href={localizedUrl(url, DEFAULT_LOCALE)} />
                    </>
                )}

                {/* Open Graph */}
                <meta property="og:site_name" content={SITE_NAME} />
                <meta property="og:type" content="website" />
                <meta property="og:locale" content={OG_LOCALE[locale]} />
                {LOCALES.filter((lang) => lang !== locale).map((lang) => (
                    <meta key={`og-locale-${lang}`} property="og:locale:alternate" content={OG_LOCALE[lang]} />
                ))}
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={canonical} />
                <meta property="og:image" content={imageUrl} />
                <meta property="og:image:secure_url" content={imageUrl} />
                <meta property="og:image:width" content={String(OG_IMAGE.width)} />
                <meta property="og:image:height" content={String(OG_IMAGE.height)} />
                <meta property="og:image:alt" content={t('seo.ogImageAlt')} />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content={imageUrl} />
                <meta name="twitter:image:alt" content={t('seo.ogImageAlt')} />

                {!hasNoIndex && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: serializeGraph(graph) }}
                    />
                )}
            </Head>


            <main className={`relative ${roboto.variable} bg-tertiary pt-10 w-full block`}>
                <FloatingDots />
                <div className="relative z-10 w-full block">
                    <Cursor />
                    <div className="relative z-20 w-full block">
                        <Header />
                        {heading && <h1 className="sr-only">{heading}</h1>}
                        {children}
                    </div>
                </div>
            </main>

            {enableBot && <ChatBotView />}
            <Settings />

            <Footer textPage={ textPage } linkPage={ linkPage } />
        </>
    )
};

export default Layout;