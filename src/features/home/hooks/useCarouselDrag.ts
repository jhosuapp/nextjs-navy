import { useCallback, useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";

type DragConstraints = { left: number; right: number };

type CarouselDrag = {
    trackRef: RefObject<HTMLDivElement | null>;
    constraints: DragConstraints;
    onDragStart: () => void;
    onDragEnd: () => void;
    /** Anula el clic que el navegador dispara al soltar tras arrastrar. */
    onClickCapture: (event: MouseEvent<HTMLDivElement>) => void;
};

/**
 * Arrastre horizontal manual de un carrusel que además se desplaza con el
 * scroll entre 0 y `-scrollOffset` (en un sentido u otro). Los límites cubren
 * el peor caso de ese desplazamiento, así la fila nunca deja un hueco vacío.
 */
const useCarouselDrag = (viewportRef: RefObject<HTMLDivElement | null>, scrollOffset: number): CarouselDrag => {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const draggedRef = useRef(false);
    const [constraints, setConstraints] = useState<DragConstraints>({ left: 0, right: 0 });

    useEffect(() => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        if (!viewport || !track) return;

        const measure = (): void => {
            const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
            // Con el scroll en 0 el borde izquierdo exige `x <= 0`; con el scroll en
            // `-offset` el derecho exige reservar ese margen. Vale para ambas direcciones.
            setConstraints({ left: Math.min(0, scrollOffset - overflow), right: 0 });
        };

        const observer = new ResizeObserver(measure);
        observer.observe(viewport);
        observer.observe(track);
        measure();

        return () => observer.disconnect();
    }, [viewportRef, scrollOffset]);

    const onDragStart = useCallback(() => {
        draggedRef.current = true;
    }, []);

    // El clic llega justo después de soltar: se libera la marca en la siguiente vuelta.
    const onDragEnd = useCallback(() => {
        window.setTimeout(() => {
            draggedRef.current = false;
        }, 0);
    }, []);

    const onClickCapture = useCallback((event: MouseEvent<HTMLDivElement>) => {
        if (!draggedRef.current) return;
        event.stopPropagation();
        event.preventDefault();
    }, []);

    return { trackRef, constraints, onDragStart, onDragEnd, onClickCapture };
};

export { useCarouselDrag };
