import { useEffect, useState, type RefObject } from "react";

type FitText = {
    /** Tamaño de fuente en px con el que el texto ocupa todo el ancho; `null` hasta medir. */
    fontSize: number | null;
};

/**
 * Ajusta el tamaño de fuente de una línea para que ocupe exactamente el ancho
 * de su contenedor, sea cual sea el idioma o la pantalla. El ancho del texto es
 * proporcional al tamaño de fuente, así que basta una medición por cambio.
 */
const useFitText = (
    containerRef: RefObject<HTMLElement | null>,
    textRef: RefObject<HTMLElement | null>,
    minSize = 24,
    maxSize = 320
): FitText => {
    const [fontSize, setFontSize] = useState<number | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        const text = textRef.current;
        if (!container || !text) return;

        const fit = (): void => {
            const current = parseFloat(getComputedStyle(text).fontSize);
            const textWidth = text.scrollWidth;
            if (!current || !textWidth) return;
            const next = Math.min(maxSize, Math.max(minSize, (container.clientWidth / textWidth) * current));
            // Evita bucles por diferencias de subpíxel.
            setFontSize((prev) => (prev !== null && Math.abs(prev - next) < 0.5 ? prev : next));
        };

        const observer = new ResizeObserver(fit);
        observer.observe(container);
        // La fuente web cambia el ancho del texto al cargar.
        void document.fonts?.ready.then(fit);
        fit();

        return () => observer.disconnect();
    }, [containerRef, textRef, minSize, maxSize]);

    return { fontSize };
};

export { useFitText };
