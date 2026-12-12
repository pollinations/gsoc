import { ContentHeader, LinkCard } from "@pollinations/ui";
import { Prose } from "@pollinations/ui/markdown";
import { Fragment, type ReactNode, useEffect } from "react";
import { type Doc, ideas, list, mentorName, prepareMarkdown, text } from "../content";

const SITE_TITLE = "Pollinations GSoC 2027";

export function useTitle(title: string) {
    useEffect(() => {
        document.title = title === SITE_TITLE ? title : `${title} · ${SITE_TITLE}`;
    }, [title]);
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

export function Tldr({ items }: { items: string[] }) {
    if (items.length === 0) return null;
    return (
        <section aria-label="In short" className="flex max-w-3xl flex-col gap-3">
            <h2 className="font-subheading text-sm uppercase tracking-wide text-theme-text-muted">
                In short
            </h2>
            <ul className="flex list-disc flex-col gap-1 pl-5">
                {items.map((item) => (
                    <li key={item}>
                        <Prose className="[&_p]:m-0">{prepareMarkdown(item)}</Prose>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export function MarkdownPage({ doc, children }: { doc: Doc; children?: ReactNode }) {
    const title = text(doc.data.title);
    useTitle(title);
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
            <Prose className="max-w-3xl">{prepareMarkdown(doc.body)}</Prose>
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
                            {mentorName(idea.data.primary_mentor)} and {mentorName(idea.data.backup_mentor)}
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
            "Mentors",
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
            </dd>
        </dl>
    );
}
