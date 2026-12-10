import type { RankingEntry, TesterInfo, TopTestersData } from "@/features/top-testers/interfaces";
import { monthKey, monthStart } from "@/config/lib/testers";

const TESTERS: TesterInfo[] = [
    { discord_id: "demo-4", nick: "Demo_Tester_01", role_name: "Verified Tester", role_colour: "#3b82f6" },
    { discord_id: "demo-5", nick: "Demo_Tester_02", role_name: "Verified Tester", role_colour: "#3b82f6" },
    { discord_id: "demo-7", nick: "Demo_Tester_04", role_name: "Trial Tester", role_colour: "#22c55e" },
    { discord_id: "demo-8", nick: "Demo_Tester_05", role_name: "Trial Tester", role_colour: "#22c55e" },
    { discord_id: "demo-6", nick: "Demo_Tester_03", role_name: "Verified Tester", role_colour: "#3b82f6" },
];

export const getDummyTopTesters = (now: Date = new Date()): TopTestersData => {
    const current = monthKey(now);
    const previous = monthKey(monthStart(now, -1));

    const rankings: Record<string, RankingEntry[]> = {
        all: [["demo-4", 312], ["demo-5", 187], ["demo-7", 96], ["demo-6", 64], ["demo-8", 41]],
        [current]: [["demo-4", 24], ["demo-5", 11], ["demo-7", 9], ["demo-8", 5]],
        [previous]: [["demo-5", 28], ["demo-4", 21], ["demo-8", 7], ["demo-6", 4]],
    };

    return {
        months: [current, previous],
        currentMonth: current,
        testers: Object.fromEntries(TESTERS.map((tester) => [tester.discord_id, tester])),
        rankings,
        generatedAt: now.toISOString(),
    };
};
