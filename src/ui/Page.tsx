import { ContentHeader, LinkCard } from "@pollinations/ui";
import { Fragment, type ReactNode, useEffect } from "react";
import { DRAFT, type Doc, ideas, list, mentorName, text } from "../content";
import { Markdown } from "./Markdown";

const SITE_TITLE = "Pollinations GSoC 2027";
const MAX_TITLE = 60;
const MENTORS_LABEL = DRAFT ? "Proposed mentors" : "Mentors";

function setMeta(name: string, content: string) {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.append(tag);
    }
    tag.content = content;
}

/**
 * Sets the tab title (with the site name when it still fits in 60 characters),
 * the meta description, and noindex for pages that don't exist.
 */
export function useTitle(title: string, description?: string, noindex = false) {
    useEffect(() => {
        const full = `${title} · ${SITE_TITLE}`;
        document.title = title.includes("Pollinations") || full.length > MAX_TITLE ? title : full;
        if (description) setMeta("description", description);
        setMeta("robots", noindex ? "noindex" : "index, follow");
    }, [title, description, noindex]);
}

/** The GitHub page of an issue or pull request in the main repository. */
export function issueUrl(number: string) {
    return `https://github.com/pollinations/pollinations/issues/${number}`;
}

/** Headings in content mark one emphasised phrase with *asterisks*. */
export function Heading({ value }: { value: string }) {
    const parts = value.split(/\*(.+?)\*/g);
    return (
        <>
            {parts.map((part, index) =>
                index % 2 === 1 ? (
                    <em key={part}>{part}</em>
                ) : (
                    <Fragment key={part || index}>{part}</Fragment>
                ),
            )}
        </>
    );
}

/**
 * The TL;DR under the page header: three to six numbered points from `tldr:`
 * in the front matter, as inline Markdown. ==text== highlights the one line a
 * reader must not miss.
 */
export function Tldr({ items }: { items: string[] }) {
    if (items.length === 0) return null;
    return (
        <aside
            aria-label="TL;DR: the short version"
            className="flex max-w-3xl flex-col gap-3 border-y border-theme-border py-5"
        >
            <p className="font-subheading text-sm uppercase tracking-wide text-theme-text-muted">TL;DR</p>
            <ol className="flex list-decimal flex-col gap-2 pl-6">
                {items.map((item) => (
                    <li key={item}>
                        <Markdown className="[&_p]:m-0">{item}</Markdown>
                    </li>
                ))}
            </ol>
        </aside>
    );
}

/** An idea's TL;DR, built from its front matter so it always matches the page. */
export function ideaTldr(idea: Doc): string[] {
    const primary = mentorName(idea.data.primary_mentor);
    const backup = mentorName(idea.data.backup_mentor);
    const mentors =
        idea.data.co_mentored === true
            ? `${MENTORS_LABEL}: ${primary} and ${backup}, co-mentoring.`
            : `${MENTORS_LABEL}: ${primary} (primary) and ${backup} (backup).`;
    return [
        `**In short:** ${text(idea.data.in_short)}`,
        `${text(idea.data.size_hours)} hours · ${text(idea.data.difficulty)} · ${text(idea.data.theme)}`,
        mentors,
        `First step: [set up the repository](${text(idea.data.setup)}), then ==pick a [warm-up task](#warm-up-tasks)==.`,
        `[See all ${ideas.length} ideas](/ideas), with size, difficulty and mentors.`,
    ];
}

export function MarkdownPage({ doc, children }: { doc: Doc; children?: ReactNode }) {
    const title = text(doc.data.title);
    useTitle(title, doc.data.description ? text(doc.data.description) : undefined);
    return (
        <article className="flex flex-col gap-10">
            <ContentHeader
                eyebrow="Google Summer of Code 2027"
                title={<Heading value={text(doc.data.heading ?? doc.data.title)} />}
                subtitle={doc.data.lead ? text(doc.data.lead) : undefined}
                variant="page"
            />
            <Tldr items={list(doc.data.tldr)} />
            {children}
            <Markdown className="max-w-3xl">{doc.body}</Markdown>
        </article>
    );
}

export function IdeaCards() {
    return (
        <section aria-label="Project ideas" className="grid gap-4 sm:grid-cols-2">
            {ideas.map((idea) => (
                <LinkCard key={idea.slug} href={`/ideas/${idea.slug}`} showIcon={false}>
                    <div className="flex flex-col gap-2 p-1">
                        <span className="text-sm text-theme-text-muted">
                            {text(idea.data.size_hours)} hours · {text(idea.data.difficulty)}
                        </span>
                        <span className="font-subheading text-lg text-theme-text-strong">
                            {text(idea.data.title)}
                        </span>
                        <span className="text-theme-text-base">{text(idea.data.in_short)}</span>
                        <span className="text-sm text-theme-text-muted">
                            {MENTORS_LABEL}: {mentorName(idea.data.primary_mentor)} and{" "}
                            {mentorName(idea.data.backup_mentor)}
                        </span>
                    </div>
                </LinkCard>
            ))}
        </section>
    );
}

export function IdeaFacts({ idea }: { idea: Doc }) {
    const coMentored = idea.data.co_mentored === true;
    const facts: [string, string][] = [
        ["Size", `${text(idea.data.size_hours)} hours`],
        ["Difficulty", text(idea.data.difficulty)],
        ["Theme", text(idea.data.theme)],
        [
            MENTORS_LABEL,
            coMentored
                ? `${mentorName(idea.data.primary_mentor)} and ${mentorName(idea.data.backup_mentor)} (co-mentored)`
                : `${mentorName(idea.data.primary_mentor)} (primary), ${mentorName(idea.data.backup_mentor)} (backup)`,
        ],
        ["Skills", list(idea.data.skills).join(", ")],
    ];
    return (
        <dl className="grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-[max-content_1fr]">
            {facts.map(([label, value]) => (
                <Fragment key={label}>
                    <dt className="text-sm text-theme-text-muted">{label}</dt>
                    <dd className="text-theme-text-strong">{value}</dd>
                </Fragment>
            ))}
            <dt className="text-sm text-theme-text-muted">Code</dt>
            <dd>
                <a className="underline underline-offset-4" href={text(idea.data.repository)}>
                    {text(idea.data.repository).replace("https://github.com/", "")}
                </a>
                {" · "}
                <a className="underline underline-offset-4" href={text(idea.data.setup)}>
                    setup
                </a>
            </dd>
            {list(idea.data.related_issues).length > 0 && (
                <>
                    <dt className="text-sm text-theme-text-muted">Related issues</dt>
                    <dd>
                        <ul className="flex flex-col gap-1">
                            {list(idea.data.related_issues).map((issue) => {
                                const [number, ...rest] = issue.split(" ");
                                return (
                                    <li key={issue}>
                                        <a className="underline underline-offset-4" href={issueUrl(number)}>
                                            #{number}
                                        </a>{" "}
                                        {rest.join(" ")}
                                    </li>
                                );
                            })}
                        </ul>
                    </dd>
                </>
            )}
        </dl>
    );
}
