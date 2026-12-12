import { Fragment, type ReactNode } from "react";
import { type Idea, IDEAS, MENTORS_LABEL, mentorLine, type Page } from "@/lib/content";
import { ContentHeader, LinkCard } from "./ui";

/** Headings in content mark one emphasised phrase with *asterisks*. */
export function HeadingText({ value }: { value: string }) {
    const parts = value.split(/\*(.+?)\*/g);
    return (
        <>
            {parts.map((part, index) =>
                index % 2 === 1 ? <em key={part}>{part}</em> : <Fragment key={part || index}>{part}</Fragment>,
            )}
        </>
    );
}

/** Rendered Markdown from content/, styled by .site-prose in globals.css. */
export function Prose({ html }: { html: string }) {
    return <div className="site-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * The TL;DR under the page header: three to six numbered points, as on
 * gsoc.elixpo.com. ==text== in a point is highlighted.
 */
export function Tldr({ items }: { items: string[] }) {
    if (items.length === 0) return null;
    return (
        <aside aria-label="TL;DR: the short version" className="site-tldr max-w-3xl border-y border-theme-border py-5">
            <p className="mb-3 font-subheading text-sm uppercase tracking-wide text-theme-text-muted">TL;DR</p>
            <ol className="flex list-decimal flex-col gap-2 pl-6">
                {items.map((html) => (
                    <li key={html} dangerouslySetInnerHTML={{ __html: html }} />
                ))}
            </ol>
        </aside>
    );
}

export function MarkdownPage({ page, children }: { page: Page; children?: ReactNode }) {
    return (
        <article className="flex flex-col gap-10">
            <ContentHeader
                eyebrow="Google Summer of Code 2027"
                title={<HeadingText value={page.heading} />}
                subtitle={page.lead || undefined}
                variant="page"
            />
            <Tldr items={page.tldr} />
            {children}
            <Prose html={page.html} />
        </article>
    );
}

export function IdeaCards() {
    return (
        <section aria-label="Project ideas" className="grid gap-4 sm:grid-cols-2">
            {IDEAS.map((idea) => (
                <LinkCard key={idea.slug} href={`/ideas/${idea.slug}/`} showIcon={false}>
                    <div className="flex flex-col gap-2 p-1">
                        <span className="text-sm text-theme-text-muted">
                            {idea.sizeHours} hours · {idea.difficulty}
                        </span>
                        <span className="font-subheading text-lg text-theme-text-strong">{idea.title}</span>
                        <span className="text-theme-text-base">{idea.inShort}</span>
                        <span className="text-sm text-theme-text-muted">
                            {MENTORS_LABEL}: {mentorLine(idea)}
                        </span>
                    </div>
                </LinkCard>
            ))}
        </section>
    );
}

const link = "underline underline-offset-4";

export function IdeaFacts({ idea }: { idea: Idea }) {
    const facts: [string, ReactNode][] = [
        ["Size", `${idea.sizeHours} hours`],
        ["Difficulty", idea.difficulty],
        ["Theme", idea.theme],
        [MENTORS_LABEL, mentorLine(idea)],
        ["Skills", idea.skills.join(", ")],
        [
            "Code",
            <>
                <a className={link} href={idea.repository}>
                    {idea.repository.replace("https://github.com/", "")}
                </a>
                {" · "}
                <a className={link} href={idea.setup}>
                    setup
                </a>
            </>,
        ],
    ];
    if (idea.relatedIssues.length > 0) {
        facts.push([
            "Related issues",
            <ul key="issues" className="flex flex-col gap-1">
                {idea.relatedIssues.map((issue) => (
                    <li key={issue.number}>
                        <a className={link} href={`${idea.repository}/issues/${issue.number}`}>
                            #{issue.number}
                        </a>{" "}
                        {issue.title}
                    </li>
                ))}
            </ul>,
        ]);
    }
    return (
        <dl className="grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-[max-content_1fr]">
            {facts.map(([label, value]) => (
                <Fragment key={label}>
                    <dt className="text-sm text-theme-text-muted">{label}</dt>
                    <dd className="text-theme-text-strong">{value}</dd>
                </Fragment>
            ))}
        </dl>
    );
}
