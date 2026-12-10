import type { NextApiResponse } from "next";
import { DATA_SOURCE_HEADER, type DataSource } from "@/shared/constants/dataSource";

export type FallbackResult<T> = {
    data: T;
    isFallback: boolean;
};

/**
 * Ejecuta una lectura de base de datos y, si falla, devuelve datos de ejemplo
 * en lugar de propagar el error. Así la web sigue navegable con la base caída
 * y la UI puede avisar de que lo que se ve es de ejemplo (`isFallback`).
 */
export async function withDbFallback<T>(
    label: string,
    read: () => Promise<T>,
    fallback: () => T
): Promise<FallbackResult<T>> {
    try {
        return { data: await read(), isFallback: false };
    } catch (error) {
        console.error(`[db-fallback] ${label} failed, serving sample data:`, error);
        return { data: fallback(), isFallback: true };
    }
}

/** Marca la respuesta de una ruta API con el origen de sus datos. */
export const setDataSource = (res: NextApiResponse, isFallback: boolean): void => {
    const source: DataSource = isFallback ? "fallback" : "live";
    res.setHeader(DATA_SOURCE_HEADER, source);
    // Los datos de ejemplo no deben quedarse en la caché del CDN.
    if (isFallback) res.setHeader("Cache-Control", "no-store");
};
