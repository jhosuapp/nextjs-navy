import { memo, useRef, type JSX, type RefObject } from "react";
import { motion } from "framer-motion";
import type { FaqItem as FaqItemData } from "@/shared/seo/jsonLd";
import { useFaqItemParallax } from "../../hooks/useFaqItemParallax";

import styles from "./faq.module.css";

type Props = {
    faq: FaqItemData;
    defaultOpen: boolean;
    /** Posición en la lista y total: deciden la velocidad de cada pregunta. */
    index: number;
    total: number;
    /** Ref externa del contenedor: la usa la sección para limitar la bajada del título. */
    wrapperRef?: RefObject<HTMLDivElement | null>;
};

/**
 * Pregunta con el mismo parallax en escalera que los contadores. Como las de
 * arriba suben más que las de abajo, nunca se pisan.
 */
const FaqItem = memo(({ faq, defaultOpen, index, total, wrapperRef }: Props): JSX.Element => {
    const ownRef = useRef<HTMLDivElement>(null);
    const ref = wrapperRef ?? ownRef;
    const y = useFaqItemParallax(ref, index, total);

    return (
        <motion.div ref={ ref } style={{ y }}>
            <details className={ styles.faq__item } open={ defaultOpen }>
                <summary className={ styles.faq__question }>
                    <h3>{ faq.question }</h3>
                    <span className={ styles.faq__icon } aria-hidden="true" />
                </summary>
                <div className={ styles.faq__body }>
                    <div className={ styles.faq__clip }>
                        <p className={ styles.faq__answer }>{ faq.answer }</p>
                    </div>
                </div>
            </details>
        </motion.div>
    );
});

FaqItem.displayName = "FaqItem";

export { FaqItem };
