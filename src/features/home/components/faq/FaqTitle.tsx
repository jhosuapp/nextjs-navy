import { memo, useRef, type JSX } from "react";
import { motion, useInView } from "framer-motion";
import { useFitText } from "@/shared/hooks/useFitText";
import { letterScatterMotion } from "@/shared/motion/letter.motion";

import styles from "./faq.module.css";

type Props = {
    id: string;
    text: string;
};

/**
 * Título de la sección a todo el ancho (el tamaño se ajusta al contenedor) que
 * entra letra a letra al aparecer en pantalla: las letras llegan dispersas y
 * se ordenan del centro hacia los extremos. Los lectores de pantalla leen el
 * texto completo (`aria-label`), no las letras sueltas.
 */
const FaqTitle = memo(({ id, text }: Props): JSX.Element => {
    const containerRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const { fontSize } = useFitText(containerRef, titleRef);
    // Entra en cuanto casi todo el título está en pantalla
    // (no "all": el ajuste de tamaño puede dejarlo 1px más ancho que su contenedor).
    const isInView = useInView(titleRef, { once: true, amount: 0.9 });
    const letters = Array.from(text);

    return (
        <div ref={ containerRef } className={ styles.faq__titleWrap }>
            <h2
                id={ id }
                ref={ titleRef }
                aria-label={ text }
                className={ styles.faq__title }
                style={ fontSize ? { fontSize: `${fontSize}px` } : undefined }
            >
                {letters.map((char, index) => {
                    const motionProps = letterScatterMotion(index, letters.length);
                    return (
                        <span key={ `${char}-${index}` } className={ styles.faq__letterMask } aria-hidden="true">
                            <motion.span
                                className={ styles.faq__letter }
                                initial={ motionProps.initial }
                                animate={ isInView ? motionProps.animate : motionProps.initial }
                            >
                                { char === " " ? " " : char }
                            </motion.span>
                        </span>
                    );
                })}
            </h2>
        </div>
    );
});

FaqTitle.displayName = "FaqTitle";

export { FaqTitle };
