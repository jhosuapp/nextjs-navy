import { ReactNode, useRef, type JSX } from "react";
import { motion, useScroll, useTransform } from "framer-motion"
import { useCarouselDrag } from "../../hooks/useCarouselDrag";
import styles from "./wrapperCarousel.module.css"

type Props = {
    children: ReactNode;
    reverse?: boolean;
    /** Permite arrastrar la fila a mano además del desplazamiento con el scroll. */
    isDraggable?: boolean;
}

const SCROLL_DISTANCE = 400;

const WrapperCarousel = ({ children, reverse = false, isDraggable = false }: Props): JSX.Element => {
    const ref = useRef<HTMLDivElement>(null)
    const { trackRef, constraints, onDragStart, onDragEnd, onClickCapture } = useCarouselDrag(ref, SCROLL_DISTANCE);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x = useTransform(
        scrollYProgress,
        [0, 1],
        reverse ? [-SCROLL_DISTANCE, 0] : [0, -SCROLL_DISTANCE]
    )

    if (!isDraggable) {
        return (
            <div ref={ref} className={styles.carousel}>
                <motion.div className={styles.carousel__track} style={{ x }}>
                    {children}
                </motion.div>
            </div>
        )
    }

    // Dos capas: la exterior sigue al scroll y la interior se arrastra.
    return (
        <div ref={ref} className={styles.carousel}>
            <motion.div style={{ x }}>
                <motion.div
                    ref={trackRef}
                    className={`${styles.carousel__track} ${styles.carousel__draggable}`}
                    drag="x"
                    dragConstraints={constraints}
                    dragElastic={0.12}
                    dragTransition={{ power: 0.25, timeConstant: 260, bounceStiffness: 260, bounceDamping: 30 }}
                    onDragStart={onDragStart}
                    onDragEnd={onDragEnd}
                    onClickCapture={onClickCapture}
                >
                    {children}
                </motion.div>
            </motion.div>
        </div>
    )
}

export { WrapperCarousel }
