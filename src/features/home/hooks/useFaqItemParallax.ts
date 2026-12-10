import { useScroll, useTransform, type MotionValue } from "framer-motion";
import type { RefObject } from "react";
import { useMediaQuery } from "@/shared/hooks/useMediaquery";

/** Píxeles que sube cada escalón: en móvil el movimiento es más suave. */
const PARALLAX_STEP_DESKTOP = 30;
const PARALLAX_STEP_MOBILE = 12;

/**
 * Parallax de una pregunta, igual que el de los contadores: sube de forma
 * continua durante todo su paso por la pantalla, y cada una a distinta
 * velocidad (la primera más rápido, la última más despacio: efecto escalera).
 */
const useFaqItemParallax = (
    ref: RefObject<HTMLElement | null>,
    index: number,
    total: number
): MotionValue<number> => {
    const isDesk = useMediaQuery({ breakpoint: 1024 });
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const step = isDesk ? PARALLAX_STEP_DESKTOP : PARALLAX_STEP_MOBILE;
    return useTransform(scrollYProgress, [0, 1], [0, -step * (total - index)]);
};

export { useFaqItemParallax };
