/**
 * Loads the Markdown in content/ at build time. Each file has a small YAML-like
 * front matter block (key: value, and "- item" lists), then a Markdown body.
 */

export type FrontValue = string | number | boolean | string[];
export type Doc = {
    slug: string;
    data: Record<string, FrontValue>;
    body: string;
};

const ideaFiles = import.meta.glob("../content/ideas/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
}) as Record<string, string>;

const pageFiles = import.meta.glob("../content/pages/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
}) as Record<string, string>;

function parseScalar(raw: string): string | number | boolean {
    const value = raw.trim();
    if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
        return value.slice(1, -1).replace(/\\"/g, '"');
    }
    if (value === "true") return true;
    if (value === "false") return false;
    if (/^\d+$/.test(value)) return Number(value);
    return value;
}

function parseDoc(path: string, text: string): Doc {
    const fileSlug = path.split("/").pop()?.replace(/\.md$/, "") ?? path;
    const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(text);
    if (!match) return { slug: fileSlug, data: {}, body: text };

    const data: Record<string, FrontValue> = {};
    let listKey: string | null = null;
    for (const line of match[1].split(/\r?\n/)) {
        const item = /^\s+-\s+(.*)$/.exec(line);
        if (item && listKey) {
            (data[listKey] as string[]).push(String(parseScalar(item[1])));
            continue;
        }
        const pair = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line);
        if (!pair) continue;
        if (pair[2] === "") {
            listKey = pair[1];
            data[listKey] = [];
        } else {
            listKey = null;
            data[pair[1]] = parseScalar(pair[2]);
        }
    }
    const slug = typeof data.slug === "string" ? data.slug : fileSlug;
    return { slug, data, body: match[2] };
}

export const ideas: Doc[] = Object.entries(ideaFiles)
    .map(([path, text]) => parseDoc(path, text))
    .sort((a, b) => Number(a.data.order ?? 99) - Number(b.data.order ?? 99));

export const pages: Record<string, Doc> = Object.fromEntries(
    Object.entries(pageFiles).map(([path, text]) => {
        const doc = parseDoc(path, text);
        return [doc.slug, doc];
    }),
);

/**
 * True until the ideas and mentors are agreed. Shows a draft banner on every
 * page and marks mentor names as proposed. Set to false once confirmed.
 */
export const DRAFT = true;

export const MENTORS: Record<string, string> = {
    voodoohop: "Thomas Haferlach",
    "Circuit-Overtime": "Ayushman Bhattacharya",
};

export function mentorName(login: FrontValue | undefined): string {
    const key = String(login ?? "");
    return MENTORS[key] ?? key;
}

export function text(value: FrontValue | undefined): string {
    return Array.isArray(value) ? value.join(" ") : String(value ?? "");
}

export function list(value: FrontValue | undefined): string[] {
    return Array.isArray(value) ? value : [];
}
