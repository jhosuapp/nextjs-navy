import { getPublicStaff } from "@/config/lib/adminOverrides";
import { prisma } from "@/config/lib/prisma";
import { getStaffProfilesMap, resolveStaffStatus } from "@/config/lib/staffProfiles";
import { daysAgo, getTesterCountsSince, monthStart } from "@/config/lib/testers";
import { STAFF_ACTIVE_WINDOW_DAYS } from "@/shared/constants/staffProfile";
import { withDbFallback } from "@/config/lib/dbFallback";
import { FALLBACK_REVALIDATE_SECONDS } from "@/shared/constants/dataSource";
import { getDummyStaff } from "@/shared/fallback/staff.dummy";
import { GroupedStaffResponse, StaffMember } from "../interfaces";

async function getStaffData(): Promise<GroupedStaffResponse> {
    // Con overrides del panel aplicados, sin ocultos y ordenado por peso.
    const members = await getPublicStaff();
    const ids = members.map((member) => member.discord_id);

    const [profiles, totals, recent, month] = await Promise.all([
        getStaffProfilesMap(ids),
        prisma.tier_testers.findMany({ where: { discord_id: { in: ids } } }),
        getTesterCountsSince(daysAgo(STAFF_ACTIVE_WINDOW_DAYS), ids),
        getTesterCountsSince(monthStart(new Date()), ids),
    ]);
    const totalById = new Map(totals.map((row) => [row.discord_id, row.count]));

    const grouped = members.reduce<Record<string, GroupedStaffResponse[number]>>((acc, member) => {
        const roleName = member.staff_role_name;
        if (!acc[roleName]) {
            acc[roleName] = {
                role_name: roleName,
                role_colour: member.staff_role_colour,
                role_id: member.staff_role_id,
                count: 0,
                members: [],
            };
        }

        const profile = profiles.get(member.discord_id);
        const testsTotal = totalById.get(member.discord_id) ?? 0;
        const entry: StaffMember = {
            discord_id: member.discord_id,
            uuid: member.uuid,
            nick: member.nick,
            is_premium: member.is_premium,
            staff_role_id: member.staff_role_id,
            staff_role_name: member.staff_role_name,
            staff_role_colour: member.staff_role_colour,
            bio: profile?.bio ?? null,
            status: resolveStaffStatus(
                profile?.status_mode ?? null,
                recent.get(member.discord_id) ?? 0,
                testsTotal > 0
            ),
            socials: {
                instagram: profile?.instagram ?? null,
                tiktok: profile?.tiktok ?? null,
                youtube: profile?.youtube ?? null,
                twitch: profile?.twitch ?? null,
                x: profile?.x ?? null,
                github: profile?.github ?? null,
                linkedin: profile?.linkedin ?? null,
                discord_username: profile?.discord_username ?? null,
            },
            show_namemc: profile?.show_namemc ?? true,
            song: profile?.spotify_track_id
                ? {
                      id: profile.spotify_track_id,
                      title: profile.spotify_title ?? "",
                      artist: profile.spotify_artist ?? "",
                      cover: profile.spotify_cover,
                  }
                : null,
            tests_total: testsTotal,
            tests_month: month.get(member.discord_id) ?? 0,
        };

        acc[roleName].members.push(entry);
        acc[roleName].count = acc[roleName].members.length;
        return acc;
    }, {});

    return Object.values(grouped);
}

export async function fetchStaffData(): Promise<{ data: GroupedStaffResponse; revalidate: number; isFallback: boolean }> {
    const { data, isFallback } = await withDbFallback("staff", getStaffData, getDummyStaff);
    return { data, isFallback, revalidate: isFallback ? FALLBACK_REVALIDATE_SECONDS : 3600 };
}
