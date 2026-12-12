import { Heading, InlineLink } from "@pollinations/ui";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

/**
 * Markdown for content/. Same look as Prose in @pollinations/ui, plus one
 * extra: ==text== becomes <mark>, the highlighter used for the one line a
 * reader must not miss, and #1234 links to that issue. Code is left alone.
 */

type MdNode = {
    type: string;
    value?: string;
    url?: string;
    children?: MdNode[];
    data?: { hName?: string };
};

const HIGHLIGHT = /==([^=\n][^=\n]*?)==/g;
// "#21848" after a space, bracket or line start: an issue or pull request.
const ISSUE = /(^|[\s(])#(\d{3,6})\b/g;
const ISSUES_URL = "https://github.com/pollinations/pollinations/issues/";

function splitIssues(value: string): MdNode[] {
    const out: MdNode[] = [];
    let last = 0;
    for (const match of value.matchAll(ISSUE)) {
        const start = (match.index ?? 0) + match[1].length;
        if (start > last) out.push({ type: "text", value: value.slice(last, start) });
        out.push({
            type: "link",
            url: ISSUES_URL + match[2],
            children: [{ type: "text", value: `#${match[2]}` }],
        });
        last = start + match[2].length + 1;
    }
    if (last < value.length) out.push({ type: "text", value: value.slice(last) });
    return out;
}

function splitHighlights(value: string): MdNode[] {
    const out: MdNode[] = [];
    let last = 0;
    for (const match of value.matchAll(HIGHLIGHT)) {
        const start = match.index ?? 0;
        if (start > last) out.push(...splitIssues(value.slice(last, start)));
        out.push({
            type: "highlight",
            data: { hName: "mark" },
            children: splitIssues(match[1]),
        });
        last = start + match[0].length;
    }
    if (last < value.length) out.push(...splitIssues(value.slice(last)));
    return out;
}

function walk(node: MdNode) {
    // Text that is already a link keeps its own target.
    if (!node.children || node.type === "link") return;
    node.children = node.children.flatMap((child) => {
        if (child.type === "text" && child.value) return splitHighlights(child.value);
        walk(child);
        return [child];
    });
}

function remarkHighlight() {
    return (tree: MdNode) => walk(tree);
}

const components: Components = {
    h2: ({ node, ...props }) => <Heading as="h2" size="section" className="mt-10 mb-3" {...props} />,
    h3: ({ node, ...props }) => <Heading as="h3" size="subsection" className="mt-6 mb-2" {...props} />,
    p: ({ node, ...props }) => <p className="my-4 leading-relaxed" {...props} />,
    a: ({ node, ...props }) => <InlineLink {...props} />,
    ul: ({ node, ...props }) => <ul className="my-4 list-disc pl-6 leading-relaxed" {...props} />,
    ol: ({ node, ...props }) => <ol className="my-4 list-decimal pl-6 leading-relaxed" {...props} />,
    li: ({ node, ...props }) => <li className="my-1" {...props} />,
    mark: ({ node, ...props }) => <mark className="site-mark" {...props} />,
    code: ({ node, ...props }) => (
        <code className="rounded bg-theme-bg-active px-1 py-0.5 text-sm" {...props} />
    ),
    pre: ({ node, ...props }) => (
        <pre className="my-4 overflow-x-auto rounded-lg bg-theme-bg-active p-4" {...props} />
    ),
    table: ({ node, ...props }) => (
        <div className="my-4 overflow-x-auto">
            <table className="w-full border-collapse text-sm" {...props} />
        </div>
    ),
    th: ({ node, ...props }) => (
        <th className="border border-theme-border px-3 py-2 text-left font-semibold" {...props} />
    ),
    td: ({ node, ...props }) => <td className="border border-theme-border px-3 py-2" {...props} />,
};

export function Markdown({ children, className }: { children: string; className?: string }) {
    return (
        <div className={`font-body text-theme-text-base leading-relaxed ${className ?? ""}`}>
            <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkHighlight]}
                rehypePlugins={[rehypeSlug]}
                components={components}
            >
                {children}
            </ReactMarkdown>
        </div>
    );
}
