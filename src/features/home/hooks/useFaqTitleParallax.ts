import { useEffect, type RefObject } from "react";
import { useMotionValue, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Píxeles que baja el título durante su paso por la pantalla (sin límite). */
const TITLE_SCROLL_DOWN = 180;
/** Hasta qué parte de la fila de la primera pregunta puede bajar el título (50% de su altura). */
const MAX_OVERLAP = 0.5;
/** Parte del título que, como mucho, puede quedar tapada: siempre se lee al menos la mitad. */
const MAX_TITLE_HIDDEN = 0.5;

/**
 * El título baja con el scroll y pasa por detrás de las preguntas, pero nunca
 * más allá del 50% de la fila de la primera pregunta (la cabecera, no la
 * respuesta desplegada) ni tapando más de la mitad del propio título. Como esa
 * caja también sube, el límite se recalcula en cada frame con su posición
 * actual (`firstItemY`).
 */
const useFaqTitleParallax = (
    headerRef: RefObject<HTMLElement | null>,
    firstItemRef: RefObject<HTMLElement | null>,
    firstItemY: MotionValue<number>
): MotionValue<number> => {
    // Distancia en reposo (sin transformaciones) que el título puede bajar antes de
    // alcanzar su tope. Se recalcula si cambia el tamaño del título o de la pregunta.
    const restLimit = useMotionValue(Number.POSITIVE_INFINITY);

    useEffect(() => {
        const header = headerRef.current;
        const item = firstItemRef.current;
        if (!header || !item) return;

        /** Desplazamiento vertical que el parallax aplica ahora mismo al elemento. */
        const currentY = (el: HTMLElement): number => {
            const transform = getComputedStyle(el).transform;
            return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
        };

        const measure = (): void => {
            // Se mide en pantalla y se descuenta el parallax actual: queda la posición en reposo.
            const headerRect = header.getBoundingClientRect();
            const headerBottom = headerRect.bottom - currentY(header);
            const itemTop = item.getBoundingClientRect().top - currentY(item);
            const rowHeight = item.querySelector("summary")?.offsetHeight ?? item.offsetHeight;
            const maxOverlap = Math.min(rowHeight * MAX_OVERLAP, headerRect.height * MAX_TITLE_HIDDEN);
            restLimit.set(itemTop - headerBottom + maxOverlap);
        };

        const observer = new ResizeObserver(measure);
        observer.observe(header);
        observer.observe(item);
        measure();

        return () => observer.disconnect();
    }, [headerRef, firstItemRef, restLimit]);

    const { scrollYProgress } = useScroll({
        target: headerRef,
        offset: ["start end", "end start"],
    });
    const freeY = useTransform(scrollYProgress, [0, 1], [0, TITLE_SCROLL_DOWN]);

    return useTransform(() => Math.min(freeY.get(), restLimit.get() + firstItemY.get()));
};

export { useFaqTitleParallax };
