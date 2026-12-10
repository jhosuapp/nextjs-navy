import type { JSX } from "react";
import { useEffect, useRef } from 'react';
import { motion, useInView, useSpring, useTransform, useScroll } from 'framer-motion';
import { ChipModalities, PropsChipModalities } from '@/shared/components/chip-modalities/ChipModalities';

import styles from './counter.module.css';

type Props = {
    value: number;
    label: string;
    suffix?: string;
    index: number;
} & PropsChipModalities;

const AnimatedCounter = ({ value, label, suffix = '', index, modalitie, modalitieImage }:Props):JSX.Element => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const hasAnimatedRef = useRef<boolean>(false);
    
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });
    
    const y = useTransform(scrollYProgress, [0, 1], [0, -100 * (index + 1)]);
    const motionValue = useSpring(0, {
        damping: 30,
        stiffness: 100
    });
    
    // Se pinta el MotionValue directamente: framer-motion actualiza el texto sin
    // pasar por el estado de React (copiarlo a useState provocaba un bucle de renders).
    const rounded = useTransform(motionValue, latest => Math.round(latest));
    
    useEffect(() => {
        if (isInView && !hasAnimatedRef.current) {
            // Una modalidad sin tests llega como undefined: animar hacia NaN rompe el contador.
            motionValue.set(Number.isFinite(value) ? value : 0);
            hasAnimatedRef.current = true;
        }
    }, [isInView, value, motionValue]);
    
    return (
        <motion.div
            ref={ref}
            style={{ y }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { 
                opacity: 1, 
                scale: 1 
            } : {}}
            transition={{
                duration: 0.6,
                delay: index * -0.15,
                ease: [0.25, 0.46, 0.45, 0.94]
            }}
            className={ styles.counter }
        >
            <motion.div
                transition={{ 
                    delay: 0.2 + (index * 0.15),
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                }}
                className={ styles.counter__block }
            >   
                <div className={ styles.counter__modalities }>
                    <ChipModalities modalitie={ modalitie } modalitieImage={ modalitieImage } isButton />
                </div>
                <div className={ styles.counter__text }>
                    <motion.span>{rounded}</motion.span>{suffix}
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + (index * 0.15) }}
                    className={ styles.counter__label }
                >
                    {label}
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export { AnimatedCounter }