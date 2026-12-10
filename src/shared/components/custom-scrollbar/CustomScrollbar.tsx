import { memo, type JSX } from "react";
import { motion } from "framer-motion";
import { useCustomScrollbar } from "@/shared/hooks/useCustomScrollbar";

import styles from "./customScrollbar.module.css";

/**
 * Indicador de scroll de la página: sustituye a la barra nativa (oculta en
 * `globals.css`). Se arrastra y un clic en el riel salta a esa altura.
 */
const CustomScrollbar = memo((): JSX.Element => {
    const {
        trackRef, y, height, scrollable, shown, hovered, dragging,
        setHovered, onTrackDown, onThumbDown, onThumbMove, onThumbUp,
    } = useCustomScrollbar();

    return (
        <div
            ref={ trackRef }
            className={`${styles.customScrollbar} ${scrollable ? styles.customScrollbar__interactive : ""} ${hovered || dragging ? styles.customScrollbar__active : ""}`}
            aria-hidden="true"
            onPointerEnter={ () => setHovered(true) }
            onPointerLeave={ () => setHovered(false) }
            onPointerDown={ onTrackDown }
        >
            <motion.div
                className={`${styles.customScrollbar__thumb} ${dragging ? styles.customScrollbar__dragging : ""}`}
                style={{ y, height }}
                initial={{ opacity: 0 }}
                animate={{ opacity: shown ? 1 : 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onPointerDown={ onThumbDown }
                onPointerMove={ onThumbMove }
                onPointerUp={ onThumbUp }
                onPointerCancel={ onThumbUp }
            />
        </div>
    );
});

CustomScrollbar.displayName = "CustomScrollbar";

export { CustomScrollbar };
