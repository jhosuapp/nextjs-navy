import type {
    TierItem,
    TierKey,
    TierlistByGamePaginatedResponse,
    TierlistByGameSummaryResponse,
    TierlistOverallResponse,
    TierlistUser,
} from "@/features/tierlist/interfaces";
import type { Modalitie } from "@/shared/interfaces/modalities.interface";
import { DUMMY_MODES, DUMMY_PLAYERS, asTier, playerPoints, type DummyMode } from "./players.dummy";

const OVERALL_LIMIT = 10;
const OVERVIEW_LIMIT = 8;
const TIER_KEYS: TierKey[] = ["t1", "t2", "t3", "t4", "t5"];

const toUser = (player: (typeof DUMMY_PLAYERS)[number], position: number): TierlistUser => {
    const games = {} as TierlistUser["games"];
    for (const mode of DUMMY_MODES) {
        const tier = player.tiers[mode];
        if (tier) games[mode] = { name: mode, tier: asTier(tier) };
    }
    return { nick: player.nick, region: player.region, points: playerPoints(player), position, games };
};

const ranking = (): TierlistUser[] =>
    [...DUMMY_PLAYERS]
        .sort((a, b) => playerPoints(b) - playerPoints(a) || a.nick.localeCompare(b.nick))
        .map((player, index) => toUser(player, index + 1));

export const getDummyOverall = (page: number): TierlistOverallResponse => {
    const all = ranking();
    const offset = (page - 1) * OVERALL_LIMIT;
    return {
        page,
        limit: OVERALL_LIMIT,
        total: all.length,
        totalPages: Math.ceil(all.length / OVERALL_LIMIT),
        data: all.slice(offset, offset + OVERALL_LIMIT),
    };
};

/** Búsqueda exacta por nick, igual que la API (`?nick=`). */
export const getDummyUser = (nick: string): { data: TierlistUser | null } => ({
    data: ranking().find((user) => user.nick.toLowerCase() === nick.trim().toLowerCase()) ?? null,
});

const itemsFor = (mode: DummyMode, tierKey: TierKey): TierItem[] => {
    const level = tierKey.slice(1);
    return DUMMY_PLAYERS.filter((player) => player.tiers[mode]?.slice(1) === level)
        .map((player) => ({
            nick: player.nick,
            region: player.region,
            is_h: player.tiers[mode]?.startsWith("H") ?? false,
        }))
        .sort((a, b) => Number(b.is_h) - Number(a.is_h) || a.nick.localeCompare(b.nick));
};

export const getDummyByModalitieSummary = (): TierlistByGameSummaryResponse => ({
    data: DUMMY_MODES.map((mode) => ({
        game: mode as Modalitie,
        total_users: DUMMY_PLAYERS.filter((player) => player.tiers[mode]).length,
        tiers: Object.fromEntries(
            TIER_KEYS.map((key) => [key, itemsFor(mode, key).slice(0, OVERVIEW_LIMIT)])
        ) as Record<TierKey, TierItem[]>,
    })),
});

export const getDummyByModalitiePage = (
    game: string,
    tier: TierKey,
    page: number,
    limit: number
): TierlistByGamePaginatedResponse => {
    const mode = DUMMY_MODES.find((item) => item === game);
    const items = mode ? itemsFor(mode, tier) : [];
    const offset = (page - 1) * limit;
    return {
        game,
        tier,
        page,
        limit,
        total: items.length,
        totalPages: Math.ceil(items.length / limit),
        data: items.slice(offset, offset + limit),
    };
};
