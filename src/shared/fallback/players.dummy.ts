import type { Continents } from "@/shared/interfaces/regions.interface";
import type { Tiers } from "@/shared/interfaces/tiers.interface";

/**
 * Jugadores ficticios para los datos de ejemplo que se muestran cuando la base
 * de datos no responde. Los nicks llevan el prefijo `Demo` a propósito: nunca
 * deben poder confundirse con jugadores reales.
 */
export type DummyMode = "sword" | "netherite" | "crystal" | "diamond";

export type DummyPlayer = {
    nick: string;
    region: Continents;
    /** Tier por modalidad, en el formato que devuelve la API (`H1`…`L5`). */
    tiers: Partial<Record<DummyMode, string>>;
};

export const DUMMY_MODES: DummyMode[] = ["sword", "netherite", "crystal", "diamond"];

export const DUMMY_PLAYERS: DummyPlayer[] = [
    { nick: "Demo_Aurora", region: "SA", tiers: { sword: "H1", netherite: "L1", crystal: "H2", diamond: "L2" } },
    { nick: "Demo_Boreal", region: "EU", tiers: { sword: "L1", netherite: "H1", crystal: "L2" } },
    { nick: "Demo_Cobalto", region: "NA", tiers: { sword: "H2", crystal: "H1", diamond: "H2" } },
    { nick: "Demo_Delta", region: "SA", tiers: { netherite: "H2", crystal: "L1", diamond: "H1" } },
    { nick: "Demo_Eclipse", region: "AS", tiers: { sword: "L2", netherite: "L2", diamond: "L1" } },
    { nick: "Demo_Fenix", region: "SA", tiers: { sword: "H3", netherite: "H3", crystal: "H3" } },
    { nick: "Demo_Glaciar", region: "EU", tiers: { sword: "L3", crystal: "H3", diamond: "L3" } },
    { nick: "Demo_Halcon", region: "NA", tiers: { netherite: "L3", crystal: "L3", diamond: "H3" } },
    { nick: "Demo_Iris", region: "SA", tiers: { sword: "H3", netherite: "H4" } },
    { nick: "Demo_Jade", region: "EU", tiers: { sword: "H4", crystal: "L4", diamond: "H4" } },
    { nick: "Demo_Kraken", region: "SA", tiers: { netherite: "L3", diamond: "L4" } },
    { nick: "Demo_Lince", region: "AS", tiers: { sword: "L4", netherite: "H4", crystal: "H4" } },
    { nick: "Demo_Marea", region: "SA", tiers: { sword: "H4", crystal: "L4" } },
    { nick: "Demo_Nebula", region: "NA", tiers: { netherite: "L4", diamond: "H4" } },
    { nick: "Demo_Onix", region: "EU", tiers: { sword: "L4", netherite: "L4", crystal: "H5" } },
    { nick: "Demo_Prisma", region: "SA", tiers: { crystal: "L4", diamond: "L4" } },
    { nick: "Demo_Quasar", region: "SA", tiers: { sword: "H5", netherite: "H5" } },
    { nick: "Demo_Rayo", region: "NA", tiers: { sword: "L5", diamond: "H5" } },
    { nick: "Demo_Sombra", region: "EU", tiers: { netherite: "L5", crystal: "L5" } },
    { nick: "Demo_Titan", region: "SA", tiers: { sword: "H5", diamond: "L5" } },
    { nick: "Demo_Umbra", region: "AS", tiers: { crystal: "H5" } },
    { nick: "Demo_Vortex", region: "SA", tiers: { netherite: "H5", diamond: "L5" } },
    { nick: "Demo_Wyvern", region: "NA", tiers: { sword: "L5" } },
    { nick: "Demo_Zafiro", region: "EU", tiers: { crystal: "L5", netherite: "L5" } },
];

/** Mismos puntos que `TIER_POINTS` en `pages/api/tierlist/overall-upd.ts`. */
export const DUMMY_TIER_POINTS: Record<string, number> = {
    H1: 70, L1: 50, H2: 40, L2: 30, H3: 20, L3: 10, H4: 7, L4: 5, H5: 2, L5: 1,
};

/**
 * La API envía el tier en mayúsculas aunque el tipo `Tiers` lo declare en
 * minúsculas; se replica ese formato para que la UI se vea igual que con datos reales.
 */
export const asTier = (tier: string): Tiers => tier as Tiers;

export const playerPoints = (player: DummyPlayer): number =>
    Object.values(player.tiers).reduce((sum, tier) => sum + (DUMMY_TIER_POINTS[tier] ?? 0), 0);
