/**
 * Origen de los datos que sirve una página o una ruta de la API.
 *
 * `fallback` = la base de datos no respondió y se sirven datos de ejemplo
 * (`src/shared/fallback`). Las rutas API lo comunican en la cabecera
 * `X-Data-Source` y las páginas SSG en la prop `isFallback`.
 */
export const DATA_SOURCE_HEADER = "x-data-source";

export type DataSource = "live" | "fallback";

/** Con la base caída se reintenta cada minuto en lugar de en cada petición. */
export const FALLBACK_REVALIDATE_SECONDS = 60;

/** Fuerza el aviso de mantenimiento aunque la base responda (p. ej. antes de una migración). */
export const FORCE_MAINTENANCE_NOTICE = process.env.NEXT_PUBLIC_MAINTENANCE_NOTICE === "true";

export const DISCORD_URL = "https://discord.gg/navyy";
