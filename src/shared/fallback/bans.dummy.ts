import type { BansResponse, Punishment } from "@/features/bans/interfaces";

const DAY = 24 * 60 * 60 * 1000;

const ban = (
    id: number,
    nick: string,
    appliedDaysAgo: number,
    durationDays: number | null,
    isCheater: boolean,
    now: number
): Punishment => {
    const applied = now - appliedDaysAgo * DAY;
    const expiration = durationDays === null ? null : applied + durationDays * DAY;
    return {
        id,
        uuid: null,
        nick,
        is_premium: false,
        applied: new Date(applied).toISOString(),
        expiration: expiration === null ? null : new Date(expiration).toISOString(),
        permanent: expiration === null,
        active: expiration === null || expiration > now,
        // Texto neutro a propósito: son sanciones de ejemplo, no reales.
        reason: isCheater ? "Sanción de ejemplo (demo)" : "Sanción de ejemplo (demo) — conducta",
        is_cheater: isCheater,
    };
};

export const getDummyBans = (now: Date = new Date()): BansResponse => {
    const t = now.getTime();
    const all = [
        ban(9001, "Demo_Sancion_01", 2, null, true, t),
        ban(9002, "Demo_Sancion_02", 5, 30, true, t),
        ban(9003, "Demo_Sancion_03", 9, 14, false, t),
        ban(9004, "Demo_Sancion_04", 40, 7, false, t),
        ban(9005, "Demo_Sancion_05", 75, 30, true, t),
        ban(9006, "Demo_Sancion_06", 120, 15, false, t),
    ];
    return { active: all.filter((p) => p.active), inactive: all.filter((p) => !p.active) };
};
