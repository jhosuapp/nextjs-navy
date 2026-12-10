import type { NextApiRequest, NextApiResponse } from "next";
import { prisma } from "@/config/lib/prisma";
import { withRateLimit } from "@/config/lib/rateLimit";
import { setDataSource, withDbFallback } from "@/config/lib/dbFallback";
import type { OnlineStaffResponse } from "@/features/staff/interfaces";

/**
 * Staff conectado ahora mismo. El bot mantiene `online_staff` (una fila por
 * `discord_id`). Es una tabla mínima, así que en vez de `api_cache` (que
 * escribiría en BD en cada refresco) se cachea en el CDN unos segundos.
 */
async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "GET") {
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    // Con la base caída no hay nadie "en línea": se devuelve la lista vacía.
    const { data: ids, isFallback } = await withDbFallback(
        "api/staff/online",
        async () => {
            // `online_staff` está @@ignore en Prisma (no tiene clave primaria).
            const rows = await prisma.$queryRaw<Array<{ discord_id: string }>>`
                SELECT DISTINCT discord_id FROM online_staff
            `;
            return rows.map((row) => row.discord_id);
        },
        () => []
    );

    const body: OnlineStaffResponse = { ids };
    if (!isFallback) res.setHeader("Cache-Control", "public, s-maxage=30, stale-while-revalidate=30");
    setDataSource(res, isFallback);
    return res.status(200).json(body);
}

export default withRateLimit(handler);
