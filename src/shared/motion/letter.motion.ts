import { PartialMotionVariants } from "@/shared/interfaces/globals";

/** Pseudoaleatorio determinista (igual en servidor y cliente: sin desajustes de hidratación). */
const noise = (seed: number): number => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
};

/**
 * Entrada "dispersión": cada letra llega desplazada, girada y desenfocada y se
 * coloca en su sitio. El orden va del centro hacia los extremos.
 */
export const letterScatterMotion = (index: number, total: number, stagger = 0.045): PartialMotionVariants => {
    const distanceFromCenter = Math.abs(index - (total - 1) / 2);
    const direction = index % 2 === 0 ? -1 : 1;

    return {
        initial: {
            opacity: 0,
            y: `${direction * (40 + noise(index + 1) * 60)}%`,
            rotate: direction * (8 + noise(index + 7) * 14),
            scale: 0.6,
            filter: "blur(10px)",
        },
        animate: {
            opacity: 1,
            y: "0%",
            rotate: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 14,
                stiffness: 120,
                mass: 0.8,
                delay: distanceFromCenter * stagger,
                filter: { duration: 0.5, delay: distanceFromCenter * stagger },
                opacity: { duration: 0.35, delay: distanceFromCenter * stagger },
            },
        },
        exit: { opacity: 0, transition: { duration: 0.15 } },
    };
};
