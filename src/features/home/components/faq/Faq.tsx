import { memo, type JSX } from "react";
import { motion } from "framer-motion";
import type { ITranslations } from "@/shared/interfaces/globals";
import type { FaqItem } from "@/shared/seo/jsonLd";
import { fadeUpMotion } from "@/shared/motion/fadeUp.motion";

import styles from "./faq.module.css";

type Props = {
    faqs: FaqItem[];
    t: ITranslations;
};

/**
 * Preguntas frecuentes del home. `<details>` nativo: accesible por teclado,
 * funciona sin JS y las respuestas están en el HTML para los buscadores.
 */
const Faq = memo(({ faqs, t }: Props): JSX.Element | null => {
    if (!faqs.length) return null;

    return (
        <section className={ styles.faq } aria-labelledby="faq-title">
            <header className={ styles.faq__header }>
                <p className={ styles.faq__eyebrow }>{ t("faq.eyebrow") }</p>
                <h2 id="faq-title" className={ styles.faq__title }>{ t("faq.title") }</h2>
                <p className={ styles.faq__subtitle }>{ t("faq.subtitle") }</p>
            </header>

            <div className={ styles.faq__list }>
                {faqs.map((faq, index) => (
                    <motion.details
                        key={ faq.question }
                        className={ styles.faq__item }
                        open={ index === 0 }
                        {...fadeUpMotion(0.1 + index * 0.05, 0)}
                    >
                        <summary className={ styles.faq__question }>
                            <h3>{ faq.question }</h3>
                            <span className={ styles.faq__icon } aria-hidden="true" />
                        </summary>
                        <p className={ styles.faq__answer }>{ faq.answer }</p>
                    </motion.details>
                ))}
            </div>
        </section>
    );
});

Faq.displayName = "Faq";

export { Faq };
