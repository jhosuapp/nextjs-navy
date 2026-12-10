import { memo, type JSX } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/components/button/Button";
import { fadeInMotion } from "@/shared/motion/fadeIn.motion";

import styles from "./emptyState.module.css";

type Props = {
    title: string;
    description?: string;
    /** `error` = la carga falló; `empty` = cargó bien pero no hay nada que mostrar. */
    variant?: "empty" | "error";
    actionText?: string;
    onAction?: () => void;
    isActionLoading?: boolean;
    className?: string;
};

/** Mensaje para secciones sin datos o cuya carga falló. */
const EmptyState = memo(({
    title,
    description,
    variant = "empty",
    actionText,
    onAction,
    isActionLoading = false,
    className,
}: Props): JSX.Element => (
    <motion.div
        role={ variant === "error" ? "alert" : "status" }
        className={`${styles.emptyState} ${variant === "error" ? styles.emptyState__error : ""} ${className ?? ""}`}
        {...fadeInMotion(0.1, 0)}
    >
        <svg className={ styles.emptyState__icon } viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {variant === "error" ? (
                <path d="M12 9v4m0 4h.01M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.6h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
                <path d="M3 7.5 12 3l9 4.5M3 7.5v9L12 21m-9-13.5L12 12m0 9 9-4.5v-9M12 21v-9m9-4.5L12 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            )}
        </svg>
        <p className={ styles.emptyState__title }>{ title }</p>
        {description && <span className={ styles.emptyState__description }>{ description }</span>}
        {actionText && onAction && (
            <Button
                text={ actionText }
                style="secondary"
                isSmall
                isLoad={ isActionLoading }
                disabled={ isActionLoading }
                onClick={ onAction }
                className={ styles.emptyState__action }
            />
        )}
    </motion.div>
));

EmptyState.displayName = "EmptyState";

export { EmptyState };
