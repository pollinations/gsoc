/**
 * Site-wide facts and the site map. Change them here, not in components.
 */

/** The address the site is served from (gsoc.pollinations.ai; NEXT_PUBLIC_SITE_URL overrides it). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gsoc.pollinations.ai").replace(/\/$/, "");
export const SITE_NAME = "Pollinations GSoC 2027";

/**
 * Launch gate, as on gsoc.elixpo.com: until the site is built with
 * NEXT_PUBLIC_SITE_LAUNCHED=true, every page is noindex and robots.txt
 * disallows crawling.
 */
export const SITE_LAUNCHED = process.env.NEXT_PUBLIC_SITE_LAUNCHED === "true";

/**
 * True until every mentor has confirmed. Shows the draft banner on every page.
 * Each person's own status is `confirmed` in PEOPLE below.
 */
export const DRAFT = true;
export const DRAFT_NOTICE =
    "Pollinations is preparing its application. The administrators are confirmed; two mentors marked \"proposed\" are still to confirm.";

/** The date the content was last reviewed, for the sitemap and page footers. */
export const CONTENT_REVIEWED = "2026-12-12";

export const POLLINATIONS_URL = "https://pollinations.ai";
export const MAIN_REPO = "pollinations/pollinations";
export const MAIN_REPO_URL = `https://github.com/${MAIN_REPO}`;
export const GSOC_REPO_URL = "https://github.com/pollinations/gsoc";
export const QUESTIONS_URL = `${GSOC_REPO_URL}/issues`;
export const DISCORD_URL = "https://discord.gg/k9F7SyTgqn";
export const CONTACT_EMAIL = "hello@pollinations.ai";
export const GSOC_URL = "https://summerofcode.withgoogle.com/";

export const GSOC_TRADEMARK_NOTICE =
    "Google Summer of Code and the GSoC logo are trademarks of Google LLC. Pollinations is not affiliated with or endorsed by Google.";

/**
 * Everyone named on the site, by GitHub login. `mentor` people can be named on
 * ideas; `admin` people are the organisation administrators. Names marked
 * "to confirm" are taken from GitHub and replaced once each person confirms.
 */
export type Person = {
    readonly name: string;
    readonly role: string;
    readonly mentor: boolean;
    readonly admin: boolean;
    /** True once the person has agreed to their role. Unconfirmed people are labelled "proposed". */
    readonly confirmed: boolean;
    /** Published only with the person's agreement. */
    readonly email?: string;
};

export const PEOPLE: Record<string, Person> = {
    voodoohop: { name: "Thomas Haferlach", role: "Founder of Pollinations", mentor: true, admin: true, confirmed: true, email: "thomas@myceli.ai" },
    "Circuit-Overtime": { name: "Ayushman Bhattacharya", role: "Pollinations maintainer, GSoC programme lead", mentor: true, admin: false, confirmed: true, email: "ayushman@myceli.ai" },
    fisventurous: { name: "fisven", role: "Pollinations contributor (CLI, CI and the app catalog)", mentor: true, admin: false, confirmed: false },
    gggff123: { name: "Anumit Kumar Dutta", role: "Pollinations contributor (sign-in and tool calls)", mentor: true, admin: false, confirmed: false },
    ElliotEtag: { name: "Elliot Fouchy", role: "Pollinations core maintainer", mentor: false, admin: true, confirmed: true },
};

export const MENTORS = Object.fromEntries(Object.entries(PEOPLE).filter(([, person]) => person.mentor));
export const ADMINS = Object.entries(PEOPLE)
    .filter(([, person]) => person.admin)
    .map(([login, person]) => ({ login, ...person }));

/** Google's unmodified logo, from developers.google.com/open-source/gsoc/resources/media (see NOTICE). */
export const GSOC_LOGO = { src: "/brand/gsoc/GSoC-Horizontal.png", width: 920, height: 147, alt: "Google Summer of Code logo" } as const;
/** Shown above the GSoC logo. Google's brand guidelines: never in a lockup with the Pollinations mark. */
export const GSOC_LOGO_LABEL = "Pollinations is applying as a mentoring organisation to";

/** The dates a visitor needs first, from Google's official 2027 timeline (content/pages/timeline.md has the full list). */
export const KEY_DATES = [
    { date: "Now – 14 March", what: "Choose an idea, set up the code, do a warm-up task" },
    { date: "2 February 2027", what: "Organisation applications close" },
    { date: "18 February 2027", what: "Google announces the accepted organisations" },
    { date: "15–30 March 2027", what: "Contributor applications" },
] as const;

export type NavItem = { readonly href: string; readonly label: string };

/** The main navigation, in groups. The header shows them in order. */
export const NAV_GROUPS = [
    {
        label: "Explore",
        items: [
            { href: "/ideas/", label: "Ideas" },
            { href: "/about/", label: "About" },
            { href: "/mentors/", label: "Mentors" },
        ],
    },
    {
        label: "Apply",
        items: [
            { href: "/contributor-guide/", label: "Get started" },
            { href: "/warm-up/", label: "Warm-up" },
            { href: "/proposal/", label: "Proposal" },
            { href: "/timeline/", label: "Timeline" },
        ],
    },
    { label: "Help", items: [{ href: "/faq/", label: "FAQ" }] },
] as const;
export const NAV: readonly NavItem[] = NAV_GROUPS.flatMap((group): readonly NavItem[] => group.items);

export type SiteMapEntry = {
    readonly href: string;
    readonly label: string;
    /** One line on what the page is for, used in "What next" cards and the footer. */
    readonly about: string;
    readonly group: "Explore" | "Apply" | "Help" | "Policies";
};

/** Every page, in reading order. A page in content/pages must be listed here. */
export const SITE_MAP: readonly SiteMapEntry[] = [
    { href: "/", label: "Home", group: "Explore", about: "Pollinations' plans for Google Summer of Code 2027." },
    { href: "/ideas/", label: "Project ideas", group: "Explore", about: "The four project ideas, with size, difficulty and mentors." },
    { href: "/about/", label: "About Pollinations", group: "Explore", about: "What Pollinations is, and the code you would work on." },
    { href: "/mentors/", label: "Mentors", group: "Explore", about: "Who mentors each idea, and how mentoring works." },
    { href: "/operations/", label: "How we run the programme", group: "Explore", about: "Roles, the weekly rhythm, mentor cover, evaluations and escalation." },
    { href: "/why-pollinations/", label: "Why Pollinations", group: "Explore", about: "Evidence-linked answers for GSoC reviewers." },
    { href: "/contributor-guide/", label: "Get started", group: "Apply", about: "How to prepare and apply, step by step." },
    { href: "/warm-up/", label: "Warm-up", group: "Apply", about: "Set up the code without keys, and pick a first task." },
    { href: "/proposal/", label: "Proposal template", group: "Apply", about: "The sections every proposal must contain." },
    { href: "/selection/", label: "Selection criteria", group: "Apply", about: "How mentors read and rank applications." },
    { href: "/timeline/", label: "Timeline", group: "Apply", about: "The official GSoC 2027 dates and what each one means." },
    { href: "/ai-policy/", label: "AI policy", group: "Apply", about: "How you may use AI tools, and what you must disclose." },
    { href: "/faq/", label: "FAQ", group: "Help", about: "Short answers to common questions." },
    { href: "/contact/", label: "Contact", group: "Help", about: "Where to ask questions, and how to reach us privately." },
    { href: "/glossary/", label: "Glossary", group: "Help", about: "Plain definitions of the terms used on this site." },
    { href: "/code-of-conduct/", label: "Code of Conduct", group: "Policies", about: "How everyone is expected to behave, and how to report a concern." },
    { href: "/privacy/", label: "Privacy", group: "Policies", about: "What this site does, and doesn't do, with your information." },
    { href: "/terms/", label: "Terms", group: "Policies", about: "Licences, trademarks and the terms for using this site." },
];

export const FOOTER_GROUPS = (["Explore", "Apply", "Help", "Policies"] as const).map((group) => ({
    label: group,
    items: SITE_MAP.filter((page) => page.group === group && page.href !== "/"),
}));

/** Pages in the header's "More" menu: everything not in the main navigation. */
const IN_NAV = new Set<string>(["/", ...NAV.map((item) => item.href)]);
export const MORE_ITEMS: readonly SiteMapEntry[] = SITE_MAP.filter((page) => !IN_NAV.has(page.href));

export function siteMapEntry(href: string): SiteMapEntry | undefined {
    return SITE_MAP.find((page) => page.href === href);
}
