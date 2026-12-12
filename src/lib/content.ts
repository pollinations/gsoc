import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { MAIN_REPO_URL, MENTORS, SITE_MAP } from "@/data/site";
import { type Frontmatter, parseFrontmatter } from "./frontmatter";

/**
 * Reads content/ at build time, as gsoc.elixpo.com does: one Markdown file per
 * idea in content/ideas, one per page in content/pages. A missing field fails
 * the build instead of rendering an empty page.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");

export const SIZES = [90, 175, 350] as const;
export const DIFFICULTIES = ["Easy", "Intermediate", "Hard"] as const;

/** Heading anchor in GitHub's style, so links work on GitHub and here: "1. Set up" -> "1-set-up". */
export const slugify = (text: string) =>
    text
        .replace(/<[^>]+>/g, "")
        .replace(/&[a-z]+;|&#\d+;/g, "")
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");

/** Apply `change` to the HTML outside the parts matched by `skip`. */
function outside(html: string, skip: RegExp, change: (part: string) => string): string {
    return html
        .split(skip)
        .map((part, index) => (index % 2 === 1 ? part : change(part)))
        .join("");
}

/**
 * ==text==, which may wrap onto the next line and contain a link, but never
 * crosses a paragraph, list item, heading or table cell.
 */
const HIGHLIGHT = /==(?=[^\s=])((?:(?!==|<\/?(?:p|li|h\d|td|th|ul|ol)\b)[\s\S])+?)==/g;
const CODE = /(<code>[\s\S]*?<\/code>|<pre>[\s\S]*?<\/pre>)/;
const CODE_OR_LINK = /(<code>[\s\S]*?<\/code>|<pre>[\s\S]*?<\/pre>|<a\s[^>]*>[\s\S]*?<\/a>)/;

/**
 * Highlighter: ==text== becomes <mark>, drawn as a marker stroke (see
 * .site-mark in globals.css). Use it for one or two key lines per page; it
 * may wrap a link. Then #1234 becomes a link to that issue or pull request in
 * the main repository. Code and existing links are left alone.
 */
function enrich(html: string): string {
    // Code is swapped for placeholders while highlighting, so a highlight may
    // contain inline code without ever changing what the code says.
    const code: string[] = [];
    const highlighted = html
        .replace(new RegExp(CODE.source, "g"), (match) => `\u0000${code.push(match) - 1}\u0000`)
        .replace(HIGHLIGHT, '<mark class="site-mark">$1</mark>')
        .replace(/\u0000(\d+)\u0000/g, (_match, index: string) => code[Number(index)]);
    return outside(highlighted, CODE_OR_LINK, (part) =>
        part.replace(
            /(^|[\s(>])#(\d{3,6})\b/g,
            (_match, before: string, number: string) => `${before}<a href="${MAIN_REPO_URL}/issues/${number}">#${number}</a>`,
        ),
    );
}

export function renderMarkdown(markdown: string): string {
    const html = marked.parse(markdown.replace(/<!--[\s\S]*?-->\n?/g, ""), { async: false, gfm: true }) as string;
    return enrich(html)
        .replace(/<h([23])>(.*?)<\/h\1>/g, (_match, level: string, inner: string) => `<h${level} id="${slugify(inner)}">${inner}</h${level}>`)
        .replace(/<table>/g, '<div class="table-scroll" role="region" tabindex="0" aria-label="Table (scrolls sideways on small screens)"><table>')
        .replace(/<\/table>/g, "</table></div>");
}

/** One line of inline Markdown, for TL;DR points. */
export function renderInline(markdown: string): string {
    return enrich(marked.parseInline(markdown, { async: false, gfm: true }) as string);
}

function read(dir: string): { slug: string; file: string; data: Frontmatter; body: string }[] {
    const folder = path.join(CONTENT_DIR, dir);
    return fs
        .readdirSync(folder)
        .filter((name) => name.endsWith(".md"))
        .map((name) => {
            const file = `content/${dir}/${name}`;
            const { data, body } = parseFrontmatter(fs.readFileSync(path.join(folder, name), "utf8"), file);
            return { slug: name.replace(/\.md$/, ""), file, data, body };
        });
}

function str(data: Frontmatter, key: string, file: string): string {
    const value = data[key];
    if (typeof value !== "string" || !value.trim()) throw new Error(`${file}: "${key}" is required`);
    return value;
}

function num(data: Frontmatter, key: string, file: string): number {
    const value = data[key];
    if (typeof value !== "number") throw new Error(`${file}: "${key}" must be a number`);
    return value;
}

function strings(data: Frontmatter, key: string): string[] {
    const value = data[key];
    return Array.isArray(value) ? value : [];
}

export type Mentor = { login: string; name: string; role: string };

function mentor(login: string, file: string): Mentor {
    const known = MENTORS[login];
    if (!known) throw new Error(`${file}: unknown mentor "${login}" (add them to PEOPLE in src/data/site.ts, with mentor: true)`);
    return { login, ...known };
}

/** A GitHub profile picture, at twice the displayed size for sharp screens. */
export const avatarUrl = (login: string, size = 96) => `https://github.com/${login}.png?size=${size}`;

export type TocEntry = { id: string; label: string };

/** The page's second-level headings, for the "On this page" list. */
function tableOfContents(html: string): TocEntry[] {
    return [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((match) => ({
        id: match[1],
        label: match[2].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'),
    }));
}

export type Page = {
    slug: string;
    title: string;
    description: string;
    heading: string;
    lead: string;
    tldr: string[];
    /** Routes for the "What next" cards, from `next:` in the front matter. */
    next: string[];
    toc: TocEntry[];
    html: string;
};

export type Idea = {
    slug: string;
    order: number;
    title: string;
    theme: string;
    sizeHours: number;
    difficulty: string;
    primaryMentor: Mentor;
    backupMentor: Mentor;
    coMentored: boolean;
    repository: string;
    setup: string;
    summary: string;
    inShort: string;
    skills: string[];
    relatedIssues: { number: string; title: string }[];
    toc: TocEntry[];
    html: string;
};

export const PAGES: Record<string, Page> = Object.fromEntries(
    read("pages").map(({ slug, file, data, body }) => {
        const title = str(data, "title", file);
        const html = renderMarkdown(body);
        if (!SITE_MAP.some((entry) => entry.href === (slug === "home" ? "/" : `/${slug}/`))) {
            throw new Error(`${file}: add /${slug}/ to SITE_MAP in src/data/site.ts`);
        }
        return [
            slug,
            {
                slug,
                title,
                description: str(data, "description", file),
                heading: typeof data.heading === "string" ? data.heading : title,
                lead: typeof data.lead === "string" ? data.lead : "",
                tldr: strings(data, "tldr").map(renderInline),
                next: strings(data, "next").map((href) => {
                    if (!SITE_MAP.some((entry) => entry.href === href)) throw new Error(`${file}: next: ${href} is not in SITE_MAP`);
                    return href;
                }),
                toc: tableOfContents(html),
                html,
            },
        ];
    }),
);

export const IDEAS: Idea[] = read("ideas")
    .map(({ slug, file, data, body }) => {
        const sizeHours = num(data, "size_hours", file);
        if (!SIZES.includes(sizeHours as (typeof SIZES)[number])) throw new Error(`${file}: size_hours must be 90, 175 or 350`);
        const difficulty = str(data, "difficulty", file);
        if (!DIFFICULTIES.includes(difficulty as (typeof DIFFICULTIES)[number])) {
            throw new Error(`${file}: difficulty must be Easy, Intermediate or Hard`);
        }
        if (data.slug !== slug) throw new Error(`${file}: slug must match the file name`);
        const html = renderMarkdown(body);
        return {
            slug,
            order: num(data, "order", file),
            title: str(data, "title", file),
            theme: str(data, "theme", file),
            sizeHours,
            difficulty,
            primaryMentor: mentor(str(data, "primary_mentor", file), file),
            backupMentor: mentor(str(data, "backup_mentor", file), file),
            coMentored: data.co_mentored === true,
            repository: str(data, "repository", file),
            setup: str(data, "setup", file),
            summary: str(data, "summary", file),
            inShort: str(data, "in_short", file),
            skills: strings(data, "skills"),
            relatedIssues: strings(data, "related_issues").map((line) => {
                const [number, ...title] = line.split(" ");
                return { number, title: title.join(" ") };
            }),
            toc: tableOfContents(html),
            html,
        };
    })
    .sort((a, b) => a.order - b.order);

export function getPage(slug: string): Page {
    const page = PAGES[slug];
    if (!page) throw new Error(`content/pages/${slug}.md is missing`);
    return page;
}

export const MENTORS_LABEL = "Mentors";

/** A mentor's name, with "proposed" while they have not confirmed. */
function shown(mentor: { login: string; name: string }): string {
    return MENTORS[mentor.login]?.confirmed ? mentor.name : `${mentor.name} (proposed)`;
}

export function mentorLine(idea: Idea): string {
    return idea.coMentored
        ? `${idea.primaryMentor.name} and ${idea.backupMentor.name} (co-mentoring)`
        : `${idea.primaryMentor.name} (primary), ${shown(idea.backupMentor)}, backup`;
}

/** An idea's TL;DR, built from its front matter so it always matches the page. */
export function ideaTldr(idea: Idea): string[] {
    return [
        `**In short:** ${idea.inShort}`,
        `${idea.sizeHours} hours · ${idea.difficulty} · ${idea.theme}`,
        `${MENTORS_LABEL}: ${mentorLine(idea)}.`,
        `First step: [set up the repository](${idea.setup}), then ==pick a [warm-up task](#warm-up-tasks)==.`,
        `[See all ${IDEAS.length} ideas](/ideas/), with size, difficulty and mentors.`,
    ].map(renderInline);
}
