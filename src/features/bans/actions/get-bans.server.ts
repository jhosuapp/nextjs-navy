import { getPublicPunishments } from "@/config/lib/adminOverrides";
import { withDbFallback } from "@/config/lib/dbFallback";
import { FALLBACK_REVALIDATE_SECONDS } from "@/shared/constants/dataSource";
import { getDummyBans } from "@/shared/fallback/bans.dummy";
import { BansResponse } from "../interfaces";

async function getBansData(): Promise<BansResponse> {
    // Con overrides del panel aplicados y sin los baneos ocultos.
    const punishments = await getPublicPunishments();

    const now = new Date();

    const formatted = punishments.map((p) => ({
        id: p.id,
        uuid: p.uuid,
        nick: p.nick,
        is_premium: p.is_premium,
        applied: p.applied.toISOString(),
        expiration: p.expiration?.toISOString() ?? null,
        permanent: p.expiration === null,
        active: p.expiration === null || p.expiration > now,
        reason: p.reason,
        is_cheater: p.is_cheater,
    }));

    return {
        active: formatted.filter((p) => p.active),
        inactive: formatted.filter((p) => !p.active),
    };
}

export async function fetchBansData(): Promise<{ data: BansResponse; revalidate: number; isFallback: boolean }> {
    const { data, isFallback } = await withDbFallback("bans", getBansData, () => getDummyBans());
    return { data, isFallback, revalidate: isFallback ? FALLBACK_REVALIDATE_SECONDS : 86400 };
}
