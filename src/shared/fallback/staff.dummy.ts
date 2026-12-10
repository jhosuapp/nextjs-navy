import type { GroupedStaffResponse, StaffMember } from "@/features/staff/interfaces";

const NO_SOCIALS: StaffMember["socials"] = {
    instagram: null,
    tiktok: null,
    youtube: null,
    twitch: null,
    x: null,
    github: null,
    linkedin: null,
    discord_username: null,
};

type Role = { id: string; name: string; colour: string };

const member = (
    id: string,
    nick: string,
    role: Role,
    status: StaffMember["status"],
    testsTotal: number,
    testsMonth: number
): StaffMember => ({
    discord_id: id,
    uuid: null,
    nick,
    is_premium: false,
    staff_role_id: role.id,
    staff_role_name: role.name,
    staff_role_colour: role.colour,
    bio: null,
    status,
    socials: NO_SOCIALS,
    show_namemc: false,
    song: null,
    tests_total: testsTotal,
    tests_month: testsMonth,
});

const OWNER: Role = { id: "demo-role-owner", name: "Network Owner", colour: "#a855f7" };
const ADMIN: Role = { id: "demo-role-admin", name: "Admin", colour: "#ef4444" };
const TESTER: Role = { id: "demo-role-tester", name: "Verified Tester", colour: "#3b82f6" };

export const getDummyStaff = (): GroupedStaffResponse => {
    const groups: Array<[Role, StaffMember[]]> = [
        [OWNER, [member("demo-1", "Demo_Owner", OWNER, null, 0, 0)]],
        [ADMIN, [member("demo-2", "Demo_Admin", ADMIN, null, 0, 0), member("demo-3", "Demo_Moderador", ADMIN, null, 0, 0)]],
        [
            TESTER,
            [
                member("demo-4", "Demo_Tester_01", TESTER, "active", 312, 24),
                member("demo-5", "Demo_Tester_02", TESTER, "active", 187, 11),
                member("demo-6", "Demo_Tester_03", TESTER, "inactive", 64, 0),
            ],
        ],
    ];
    return groups.map(([role, members]) => ({
        role_name: role.name,
        role_colour: role.colour,
        role_id: role.id,
        count: members.length,
        members,
    }));
};
