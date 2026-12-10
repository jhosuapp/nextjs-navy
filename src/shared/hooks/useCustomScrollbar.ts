import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import { useMotionValue, type MotionValue } from "framer-motion";
import { useLenisStore } from "@/shared/stores/lenis.store";

const HIDE_DELAY_MS = 2000;
const MIN_THUMB_HEIGHT = 32;

type ScrollbarHandlers = {
    trackRef: RefObject<HTMLDivElement | null>;
    y: MotionValue<number>;
    height: MotionValue<number>;
    scrollable: boolean;
    /** El pulgar se ve: hay scroll reciente, el puntero está encima o se arrastra. */
    shown: boolean;
    hovered: boolean;
    dragging: boolean;
    setHovered: (value: boolean) => void;
    onTrackDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
    onThumbDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
    onThumbMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
    onThumbUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
};

/**
 * Lógica del indicador de scroll de la página (sustituye a la barra nativa).
 * Sigue a Lenis, se oculta tras 2 s sin scroll, se arrastra y un clic en el
 * riel salta a esa altura.
 */
const useCustomScrollbar = (): ScrollbarHandlers => {
    const lenis = useLenisStore(state => state.lenis);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const hideTimerRef = useRef<number | null>(null);
    const dragRef = useRef<{ startY: number; startScroll: number } | null>(null);
    const thumbHeightRef = useRef(MIN_THUMB_HEIGHT);
    const y = useMotionValue(0);
    const height = useMotionValue(MIN_THUMB_HEIGHT);
    const [visible, setVisible] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [scrollable, setScrollable] = useState(false);

    useEffect(() => {
        if (!lenis) return;

        const update = (): void => {
            const track = trackRef.current;
            if (!track) return;
            const trackHeight = track.clientHeight;
            const limit = lenis.limit;
            if (limit <= 0 || trackHeight <= 0) {
                setScrollable(false);
                return;
            }
            setScrollable(true);
            const viewport = window.innerHeight;
            const thumbHeight = Math.max(MIN_THUMB_HEIGHT, trackHeight * (viewport / (viewport + limit)));
            thumbHeightRef.current = thumbHeight;
            height.set(thumbHeight);
            y.set((lenis.scroll / limit) * (trackHeight - thumbHeight));
        };

        const onScroll = (): void => {
            update();
            setVisible(true);
            if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
            hideTimerRef.current = window.setTimeout(() => setVisible(false), HIDE_DELAY_MS);
        };

        // El alto de la página cambia al navegar o al cargar contenido: se recalcula.
        const observer = new ResizeObserver(update);
        observer.observe(document.body);

        lenis.on("scroll", onScroll);
        window.addEventListener("resize", update);
        update();

        return () => {
            lenis.off("scroll", onScroll);
            window.removeEventListener("resize", update);
            observer.disconnect();
            if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
        };
    }, [lenis, height, y]);

    /** Píxeles de scroll por píxel de recorrido del pulgar. */
    const scrollPerPixel = (): number => {
        const track = trackRef.current;
        if (!lenis || !track) return 0;
        const travel = track.clientHeight - thumbHeightRef.current;
        return travel > 0 ? lenis.limit / travel : 0;
    };

    const onThumbDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
        if (!lenis || event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = { startY: event.clientY, startScroll: lenis.scroll };
        setDragging(true);
    };

    const onThumbMove = (event: ReactPointerEvent<HTMLDivElement>): void => {
        const drag = dragRef.current;
        if (!lenis || !drag) return;
        const target = drag.startScroll + (event.clientY - drag.startY) * scrollPerPixel();
        lenis.scrollTo(Math.min(Math.max(target, 0), lenis.limit), { immediate: true });
    };

    const onThumbUp = (event: ReactPointerEvent<HTMLDivElement>): void => {
        if (!dragRef.current) return;
        dragRef.current = null;
        setDragging(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    /** Clic en el riel: lleva el centro del pulgar a ese punto. */
    const onTrackDown = (event: ReactPointerEvent<HTMLDivElement>): void => {
        const track = trackRef.current;
        if (!lenis || !track || event.button !== 0) return;
        const rect = track.getBoundingClientRect();
        const travel = rect.height - thumbHeightRef.current;
        if (travel <= 0) return;
        const top = event.clientY - rect.top - thumbHeightRef.current / 2;
        lenis.scrollTo(Math.min(Math.max(top / travel, 0), 1) * lenis.limit);
    };

    return {
        trackRef,
        y,
        height,
        scrollable,
        shown: scrollable && (visible || hovered || dragging),
        hovered,
        dragging,
        setHovered,
        onTrackDown,
        onThumbDown,
        onThumbMove,
        onThumbUp,
    };
};

export { useCustomScrollbar };
