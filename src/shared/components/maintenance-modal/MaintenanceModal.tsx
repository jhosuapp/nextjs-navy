import { useCallback, useRef, useSyncExternalStore, type JSX } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "next-i18next";
import { Button } from "@/shared/components/button/Button";
import { useDialogA11y } from "@/shared/hooks/useDialogA11y";
import { useDataStatusStore } from "@/shared/stores/dataStatus.store";
import { useMaintenanceStore } from "@/shared/stores/maintenance.store";
import { useLoaderStore } from "@/shared/stores/loader.store";
import { FORCE_MAINTENANCE_NOTICE } from "@/shared/constants/dataSource";
import { DISCORD_URL } from "@/shared/constants/site";
import { fadeInMotion } from "@/shared/motion/fadeIn.motion";
import { popInMotion } from "@/shared/motion/slideIn.motion";

import styles from "./maintenanceModal.module.css";
import iconClose from "@/config/assets/svg/icon-close.svg";
import iconDiscord from "@/config/assets/svg/icon-discord.svg";

const subscribeNoop = (): (() => void) => () => {};

/**
 * Aviso de mantenimiento: sale una vez por carga de la página cuando la base de datos no
 * responde (o si se fuerza con `NEXT_PUBLIC_MAINTENANCE_NOTICE`).
 */
const MaintenanceModal = (): JSX.Element | null => {
    const { t } = useTranslation("common");
    const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
    const isFallback = useDataStatusStore(state => state.isFallback);
    const dismissed = useMaintenanceStore(state => state.dismissed);
    const dismiss = useMaintenanceStore(state => state.dismiss);
    // Espera a que termine el loader y la cortina de entrada antes de mostrarse.
    const isLoadingDelay = useLoaderStore(state => state.isLoadingDelay);
    const panelRef = useRef<HTMLDivElement>(null);

    const isOpen = isClient && !isLoadingDelay && !dismissed && (isFallback || FORCE_MAINTENANCE_NOTICE);
    const close = useCallback(() => dismiss(), [dismiss]);

    useDialogA11y(isOpen, close, panelRef);

    const portalRoot = isClient ? document.getElementById("portal-modal") : null;
    if (!portalRoot) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.section className={ styles.maintenance } {...fadeInMotion(0.6, 0)}>
                    <div className={ styles.maintenance__backdrop } onClick={ close } aria-hidden="true" />
                    <motion.div
                        ref={ panelRef }
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="maintenance-title"
                        aria-describedby="maintenance-description"
                        tabIndex={ -1 }
                        className={ styles.maintenance__panel }
                        {...popInMotion()}
                    >
                        <button type="button" className={ styles.maintenance__close } onClick={ close } aria-label={ t("maintenance.close") }>
                            <Image src={ iconClose } alt="" />
                        </button>

                        <span className={ styles.maintenance__icon } aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none">
                                <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>

                        <h2 id="maintenance-title" className={ styles.maintenance__title }>{ t("maintenance.title") }</h2>
                        <div id="maintenance-description" className={ styles.maintenance__text }>
                            <p>{ t("maintenance.description") }</p>
                            <p>{ t("maintenance.note") }</p>
                        </div>

                        <div className={ styles.maintenance__actions }>
                            <Button text={ t("maintenance.cta") } style="secondary" onClick={ close } />
                            <a className={ styles.maintenance__link } href={ DISCORD_URL } target="_blank" rel="noopener noreferrer">
                                <Image src={ iconDiscord } alt="" width={ 18 } height={ 18 } />
                                { t("maintenance.discord") }
                            </a>
                        </div>
                    </motion.div>
                </motion.section>
            )}
        </AnimatePresence>,
        portalRoot
    );
};

export { MaintenanceModal };
