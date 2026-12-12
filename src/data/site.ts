/**
 * Site-wide facts. Change them here, not in components.
 */

/**
 * The address the site will be served from. Not confirmed yet: set
 * NEXT_PUBLIC_SITE_URL at build time once the domain is decided.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gsoc.pollinations.ai").replace(/\/$/, "");
export const SITE_NAME = "Pollinations GSoC 2027";

/**
 * Launch gate, as on gsoc.elixpo.com: until the site is built with
 * NEXT_PUBLIC_SITE_LAUNCHED=true, every page is noindex and robots.txt
 * disallows crawling.
 */
export const SITE_LAUNCHED = process.env.NEXT_PUBLIC_SITE_LAUNCHED === "true";

/**
 * True until the ideas and mentors are agreed. Shows the draft banner on every
 * page and labels mentors as proposed.
 */
export const DRAFT = true;
export const DRAFT_NOTICE =
    "Pollinations is preparing its application. The ideas and mentors on this site are proposals and are not yet confirmed.";

/** The date the content was last reviewed, for the sitemap. */
export const CONTENT_REVIEWED = "2026-12-12";

export const POLLINATIONS_URL = "https://pollinations.ai";
export const MAIN_REPO = "pollinations/pollinations";
export const MAIN_REPO_URL = `https://github.com/${MAIN_REPO}`;
export const GSOC_REPO_URL = "https://github.com/pollinations/gsoc";
export const QUESTIONS_URL = `${GSOC_REPO_URL}/issues`;
export const DISCORD_URL = "https://discord.gg/k9F7SyTgqn";
export const GSOC_URL = "https://summerofcode.withgoogle.com/";

export const GSOC_TRADEMARK_NOTICE =
    "Google Summer of Code and the GSoC logo are trademarks of Google LLC. Pollinations is not affiliated with or endorsed by Google.";

/** GitHub login to display name, for the mentors named in content/ideas. */
export const MENTORS: Record<string, string> = {
    voodoohop: "Thomas Haferlach",
    "Circuit-Overtime": "Ayushman Bhattacharya",
};

/** The main navigation, in order. */
export const NAV = [
    { href: "/ideas/", label: "Ideas" },
    { href: "/contributor-guide/", label: "Contributor guide" },
    { href: "/proposal/", label: "Proposal" },
    { href: "/timeline/", label: "Timeline" },
    { href: "/faq/", label: "FAQ" },
] as const;

/** Links in the footer besides the main navigation. */
export const FOOTER_LINKS = [
    { href: "/mentors/", label: "Mentors" },
    { href: "/ai-policy/", label: "AI policy" },
] as const;
