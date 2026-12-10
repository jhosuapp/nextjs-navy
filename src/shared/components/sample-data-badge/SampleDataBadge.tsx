import { memo, type JSX } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "next-i18next";
import { useDataStatusStore } from "@/shared/stores/dataStatus.store";
import { fadeInMotion } from "@/shared/motion/fadeIn.motion";

import styles from "./sampleDataBadge.module.css";

type Props = {
    className?: string;
};

/**
 * Aviso de que la sección muestra datos de ejemplo porque la base de datos no
 * respondió. Solo se pinta en ese caso (`useDataStatusStore`).
 */
const SampleDataBadge = memo(({ className }: Props): JSX.Element => {
    const isFallback = useDataStatusStore(state => state.isFallback);
    const { t } = useTranslation("common");

    return (
        <AnimatePresence>
            {isFallback && (
                <motion.p
                    role="status"
                    title={ t("sampleData.tooltip") }
                    className={`${styles.sampleDataBadge} ${className ?? ""}`}
                    {...fadeInMotion(0.2, 0)}
                >
                    <span className={ styles.sampleDataBadge__dot } aria-hidden="true" />
                    <span>{ t("sampleData.label") }</span>
                    <span className="sr-only">{ t("sampleData.tooltip") }</span>
                </motion.p>
            )}
        </AnimatePresence>
    );
});

SampleDataBadge.displayName = "SampleDataBadge";

export { SampleDataBadge };
