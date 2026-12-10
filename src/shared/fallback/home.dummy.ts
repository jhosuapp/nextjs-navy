import type { TestEntry, TierlistResumeResponse } from "@/features/home/interfaces";
import type { Modalitie } from "@/shared/interfaces/modalities.interface";
import { DUMMY_MODES, DUMMY_PLAYERS, asTier } from "./players.dummy";

const HOUR = 60 * 60 * 1000;

const latest = (isHigh: boolean, now: number): TestEntry[] => {
    const entries: TestEntry[] = [];
    for (const player of DUMMY_PLAYERS) {
        for (const mode of DUMMY_MODES) {
            const tier = player.tiers[mode];
            if (!tier || tier.startsWith("H") !== isHigh) continue;
            entries.push({
                id: entries.length + (isHigh ? 1 : 1000),
                nick: player.nick,
                region: player.region,
                tier: asTier(tier),
                game: mode as Modalitie,
                date: new Date(now - (entries.length + 1) * 3 * HOUR).toISOString(),
            });
            break;
        }
        if (entries.length === 7) break;
    }
    return entries;
};

export const getDummyResume = (now: Date = new Date()): TierlistResumeResponse => ({
    latest_h_tests: latest(true, now.getTime()),
    latest_l_tests: latest(false, now.getTime()),
    total_tests: { sword: 128, netherite: 96, crystal: 74, diamond: 52 },
});
