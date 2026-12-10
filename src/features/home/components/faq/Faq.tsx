import { memo, useRef, type JSX } from "react";
import { motion } from "framer-motion";
import type { ITranslations } from "@/shared/interfaces/globals";
import type { FaqItem as FaqItemData } from "@/shared/seo/jsonLd";
import { useFaqItemParallax } from "../../hooks/useFaqItemParallax";
import { useFaqTitleParallax } from "../../hooks/useFaqTitleParallax";
import { FaqItem } from "./FaqItem";
import { FaqTitle } from "./FaqTitle";

import styles from "./faq.module.css";

type Props = {
    faqs: FaqItemData[];
    t: ITranslations;
};

/**
 * Preguntas frecuentes del home. `<details>` nativo: accesible por teclado,
 * funciona sin JS y las respuestas están en el HTML para los buscadores.
 * El título ocupa todo el ancho y entra letra a letra; título y preguntas se
 * mueven con el scroll: el título baja (como mucho hasta el 50% de la primera
 * pregunta) y las preguntas suben por encima.
 */
const Faq = memo(({ faqs, t }: Props): JSX.Element | null => {
    const headerRef = useRef<HTMLElement>(null);
    const firstItemRef = useRef<HTMLDivElement>(null);
    // Misma posición que calcula la primera pregunta: el título la usa como tope.
    const firstItemY = useFaqItemParallax(firstItemRef, 0, faqs.length);
    const headerY = useFaqTitleParallax(headerRef, firstItemRef, firstItemY);

    if (!faqs.length) return null;

    return (
        <section className={ styles.faq } aria-labelledby="faq-title">
            <motion.header ref={ headerRef } className={ styles.faq__header } style={{ y: headerY }}>
                <FaqTitle id="faq-title" text={ t("faq.title") } />
            </motion.header>

            <div className={ styles.faq__list }>
                {faqs.map((faq, index) => (
                    <FaqItem
                        key={ faq.question }
                        faq={ faq }
                        defaultOpen={ index === 0 }
                        index={ index }
                        total={ faqs.length }
                        wrapperRef={ index === 0 ? firstItemRef : undefined }
                    />
                ))}
            </div>
        </section>
    );
});

Faq.displayName = "Faq";

export { Faq };
