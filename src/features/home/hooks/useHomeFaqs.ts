import { useMemo } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { DEFAULT_LOCALE, isSiteLocale, localizedUrl } from "@/shared/constants/site";
import { faqPageLd, type FaqItem, type JsonLdNode } from "@/shared/seo/jsonLd";
import { toFaqItems } from "../helpers/faq.helper";

type HomeFaqs = {
    faqs: FaqItem[];
    /** Nodo `FAQPage` con exactamente las mismas preguntas que se pintan. */
    faqLd: JsonLdNode;
};

/** Una sola fuente para las FAQs del home: la sección visible y su schema. */
const useHomeFaqs = (): HomeFaqs => {
    const { t } = useTranslation("home");
    const { locale: routerLocale } = useRouter();
    const locale = isSiteLocale(routerLocale) ? routerLocale : DEFAULT_LOCALE;
    const raw: unknown = t("faq.items", { returnObjects: true });

    return useMemo(() => {
        const faqs = toFaqItems(raw);
        return { faqs, faqLd: faqPageLd(faqs, localizedUrl("/", locale), locale) };
        // `raw` cambia de identidad en cada render; el contenido solo cambia con el idioma.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [locale]);
};

export { useHomeFaqs };
