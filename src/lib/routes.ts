import { IDEAS, ideaTldr, PAGES } from "./content";

/** Pages in content/pages served at /<slug>/. home and ideas have their own routes. */
export const CONTENT_PAGE_SLUGS = Object.keys(PAGES).filter((slug) => slug !== "home" && slug !== "ideas");

/** Every public route, with the trailing slash the static export uses. */
export const ALL_ROUTES = [
    "/",
    "/ideas/",
    ...IDEAS.map((idea) => `/ideas/${idea.slug}/`),
    ...CONTENT_PAGE_SLUGS.map((slug) => `/${slug}/`),
];

/** Ids that components add to every page, beside the Markdown headings. */
const COMPONENT_IDS = ["main", "what-next", "ideas-at-a-glance", "how-to-apply", "key-dates", "administrators", "mentor-cards"];

const ids = (html: string) => [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

/** For each route: the HTML written in content/ (body and TL;DR) and the anchors it can link to. */
const ROUTE_CONTENT = new Map<string, { html: string; anchors: Set<string> }>([
    ...Object.values(PAGES).map((page): [string, { html: string; anchors: Set<string> }] => {
        const route = page.slug === "home" ? "/" : `/${page.slug}/`;
        return [route, { html: page.html + page.tldr.join(""), anchors: new Set([...ids(page.html), ...COMPONENT_IDS]) }];
    }),
    ...IDEAS.map((idea): [string, { html: string; anchors: Set<string> }] => [
        `/ideas/${idea.slug}/`,
        { html: idea.html + ideaTldr(idea).join(""), anchors: new Set([...ids(idea.html), ...COMPONENT_IDS]) },
    ]),
]);

/**
 * Fails the build if any internal link in content/ points to a page that
 * doesn't exist, or to a #section that isn't on that page. Internal links
 * must end in a slash, as the static export serves them.
 */
function checkLinks() {
    const routes = new Set(ALL_ROUTES);
    const problems: string[] = [];
    for (const [from, { html }] of ROUTE_CONTENT) {
        for (const [, href] of html.matchAll(/href="((?:\/|#)[^"]*)"/g)) {
            const [path, anchor] = href.split("#");
            const target = path === "" ? from : path;
            if (!routes.has(target)) {
                problems.push(`${from} links to ${href}: no such page${target.endsWith("/") ? "" : " (add the trailing slash)"}`);
                continue;
            }
            if (anchor && !ROUTE_CONTENT.get(target)?.anchors.has(anchor)) {
                problems.push(`${from} links to ${href}: no #${anchor} on ${target}`);
            }
        }
    }
    if (problems.length > 0) throw new Error(`Broken links in content/:\n${problems.join("\n")}`);
}

checkLinks();
