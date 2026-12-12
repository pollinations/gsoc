import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ADMINS, DRAFT, GSOC_LOGO, GSOC_LOGO_LABEL, MENTORS, type Person, siteMapEntry } from "@/data/site";
import { avatarUrl, type Idea, IDEAS, MENTORS_LABEL, mentorLine, type Page, type TocEntry } from "@/lib/content";
import { ClosingScene, HeroScene, type Scene } from "./scenes";
import { ContentHeader, GitHubIcon, LinkCard } from "./ui";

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
    return <div className="site-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Breadcrumbs({ trail }: { trail: { href?: string; label: string }[] }) {
    return (
        <nav aria-label="Breadcrumb" className="site-breadcrumbs">
            <ol>
                <li>
                    <Link href="/">Home</Link>
                </li>
                {trail.map((item) => (
                    <li key={item.label}>
                        {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
}

/**
 * The TL;DR under the page header: three to six numbered points, as on
 * gsoc.elixpo.com. ==text== in a point is highlighted.
 */
export function Tldr({ items, layout = "card" }: { items: string[]; layout?: "card" | "grid" }) {
    if (items.length === 0) return null;
    if (layout === "grid") {
        // Under a diagram: the same points as numbered tiles in a row.
        return (
            <aside aria-label="TL;DR: the short version" className="site-tldr-points">
                <p className="site-tldr-label">TL;DR</p>
                <ol>
                    {items.map((html, index) => (
                        <li key={html}>
                            <span className="site-tldr-number" aria-hidden="true">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span dangerouslySetInnerHTML={{ __html: html }} />
                        </li>
                    ))}
                </ol>
            </aside>
        );
    }
    return (
        <aside aria-label="TL;DR: the short version" className="site-tldr">
            <p className="site-tldr-label">TL;DR</p>
            <ol>
                {items.map((html) => (
                    <li key={html} dangerouslySetInnerHTML={{ __html: html }} />
                ))}
            </ol>
        </aside>
    );
}

/** "On this page": the page's sections. A sticky sidebar on wide screens, a short list on phones. */
export function OnThisPage({ toc }: { toc: TocEntry[] }) {
    if (toc.length < 3) return null;
    return (
        <nav aria-label="On this page" className="site-toc">
            <p className="site-toc-label">On this page</p>
            <ol>
                {toc.map((entry) => (
                    <li key={entry.id}>
                        <a href={`#${entry.id}`}>{entry.label}</a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

/** Body text with the "On this page" list beside it. */
export function Body({ toc, children }: { toc: TocEntry[]; children: ReactNode }) {
    return (
        <div className={toc.length >= 3 ? "site-body site-body-with-toc" : "site-body"}>
            <OnThisPage toc={toc} />
            <div className="min-w-0">{children}</div>
        </div>
    );
}

/** "What next": cards for the pages named in `next:`. */
export function WhatNext({ next }: { next: string[] }) {
    const entries = next.map(siteMapEntry).filter((entry) => entry !== undefined);
    if (entries.length === 0) return null;
    return (
        <section aria-labelledby="what-next" className="site-next">
            <h2 id="what-next">What next</h2>
            <div className="grid gap-3 sm:grid-cols-3">
                {entries.map((entry) => (
                    <LinkCard key={entry.href} href={entry.href} showIcon={false}>
                        <span className="flex flex-col gap-1 p-1">
                            <span className="font-subheading text-lg text-theme-text-strong">{entry.label} →</span>
                            <span className="text-sm text-theme-text-muted">{entry.about}</span>
                        </span>
                    </LinkCard>
                ))}
            </div>
        </section>
    );
}

export function PageHeader({ page, eyebrow = "Google Summer of Code 2027" }: { page: Page; eyebrow?: string }) {
    return (
        <ContentHeader eyebrow={eyebrow} title={<HeadingText value={page.heading} />} subtitle={page.lead || undefined} variant="page" />
    );
}

/** The page title beside its TL;DR on wide screens, stacked on phones. */
export function PageIntro({ header, tldr }: { header: ReactNode; tldr: string[] }) {
    return (
        <div className={tldr.length > 0 ? "site-intro site-intro-split" : "site-intro"}>
            {header}
            <Tldr items={tldr} />
        </div>
    );
}

/**
 * A content page: breadcrumbs, header with TL;DR, graphic, body with "On this
 * page", "What next", closing scene. With `graphicFirst` the diagram comes
 * straight after the title and the TL;DR follows it as a row of points.
 */
export function MarkdownPage({
    page,
    graphic,
    graphicFirst = false,
    scene,
    children,
}: {
    page: Page;
    graphic?: ReactNode;
    graphicFirst?: boolean;
    /** A painted scene beside the title, as on the home page. */
    scene?: Scene;
    children?: ReactNode;
}) {
    const breadcrumbs = <Breadcrumbs trail={[{ label: page.title }]} />;
    return (
        <article className="site-page">
            {scene ? (
                <HeroScene scene={scene} compact>
                    {breadcrumbs}
                    <PageHeader page={page} />
                </HeroScene>
            ) : (
                breadcrumbs
            )}
            {graphicFirst ? (
                <>
                    {!scene && <PageHeader page={page} />}
                    {graphic}
                    <Tldr items={page.tldr} layout="grid" />
                </>
            ) : (
                <>
                    <PageIntro header={<PageHeader page={page} />} tldr={page.tldr} />
                    {graphic}
                </>
            )}
            {children}
            <Body toc={page.toc}>
                <Prose html={page.html} />
            </Body>
            <WhatNext next={page.next} />
            <ClosingScene />
        </article>
    );
}

export function IdeaCards() {
    return (
        <section aria-label="Project ideas" className="grid gap-4 sm:grid-cols-2">
            {IDEAS.map((idea) => (
                <LinkCard key={idea.slug} href={`/ideas/${idea.slug}/`} showIcon={false}>
                    <span className="flex flex-col gap-3 p-1">
                        <span className="flex flex-wrap items-center gap-2 text-sm text-theme-text-muted">
                            <span className="site-idea-number">{String(idea.order).padStart(2, "0")}</span>
                            {idea.theme}
                        </span>
                        <span className="font-subheading text-xl leading-tight text-theme-text-strong">{idea.title}</span>
                        <span className="text-theme-text-base">{idea.inShort}</span>
                        <span className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="g-pill">{idea.sizeHours} hours</span>
                            <span className={`g-pill g-pill-${idea.difficulty.toLowerCase()}`}>{idea.difficulty}</span>
                        </span>
                        <span className="text-sm text-theme-text-muted">
                            {MENTORS_LABEL}: {mentorLine(idea)}
                        </span>
                    </span>
                </LinkCard>
            ))}
        </section>
    );
}

function MentorFace({ login, name, size = 40 }: { login: string; name: string; size?: number }) {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="site-avatar" src={avatarUrl(login, size * 2)} alt="" width={size} height={size} loading="lazy" title={name} />
    );
}

/** The facts card at the top of an idea page. */
export function IdeaFacts({ idea }: { idea: Idea }) {
    const facts: [string, ReactNode][] = [
        ["Size", idea.sizeHours === 350 ? "350 hours (175-hour core)" : `${idea.sizeHours} hours`],
        ["Difficulty", <span key="d" className={`g-pill g-pill-${idea.difficulty.toLowerCase()}`}>{idea.difficulty}</span>],
        ["Theme", idea.theme],
        ["Skills", idea.skills.join(", ")],
        [
            "Code",
            <span key="c">
                <a href={idea.repository}>{idea.repository.replace("https://github.com/", "")}</a>
                {" · "}
                <Link href={idea.setup}>set up without keys</Link>
            </span>,
        ],
    ];
    return (
        <section aria-label="Idea facts" className="site-facts">
            <dl>
                {facts.map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>
            <div className="site-facts-mentors">
                <p className="site-facts-label">{MENTORS_LABEL}</p>
                {[idea.primaryMentor, idea.backupMentor].map((mentor, index) => (
                    <a key={mentor.login} href={`https://github.com/${mentor.login}`} className="site-mentor-row">
                        <MentorFace login={mentor.login} name={mentor.name} />
                        <span>
                            <span className="block text-theme-text-strong">{mentor.name}</span>
                            <span className="block text-sm text-theme-text-muted">
                                {idea.coMentored ? "Co-mentor" : index === 0 ? "Primary mentor" : "Backup mentor"}
                            </span>
                        </span>
                    </a>
                ))}
            </div>
            {idea.relatedIssues.length > 0 && (
                <div className="site-facts-issues">
                    <p className="site-facts-label">Related issues</p>
                    <ul>
                        {idea.relatedIssues.map((issue) => (
                            <li key={issue.number}>
                                <a href={`${idea.repository}/issues/${issue.number}`}>#{issue.number}</a> {issue.title}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}

/** Previous and next idea, at the foot of an idea page. */
export function IdeaPager({ idea }: { idea: Idea }) {
    const index = IDEAS.findIndex((item) => item.slug === idea.slug);
    const previous = IDEAS[index - 1];
    const next = IDEAS[index + 1];
    return (
        <nav aria-label="More ideas" className="site-pager">
            {previous ? (
                <Link href={`/ideas/${previous.slug}/`} rel="prev">
                    <span className="site-pager-label">← Previous idea</span>
                    <span className="site-pager-title">{previous.title.split(":")[0]}</span>
                </Link>
            ) : (
                <Link href="/ideas/">
                    <span className="site-pager-label">← All ideas</span>
                    <span className="site-pager-title">Project ideas</span>
                </Link>
            )}
            {next ? (
                <Link href={`/ideas/${next.slug}/`} rel="next" className="text-right">
                    <span className="site-pager-label">Next idea →</span>
                    <span className="site-pager-title">{next.title.split(":")[0]}</span>
                </Link>
            ) : (
                <Link href="/ideas/" className="text-right">
                    <span className="site-pager-label">All ideas →</span>
                    <span className="site-pager-title">Project ideas</span>
                </Link>
            )}
        </nav>
    );
}

function MailIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </svg>
    );
}

/** One person: picture, name, role, badges, GitHub and email, and (for mentors) the ideas they mentor. */
function PersonCard({ login, person, showIdeas }: { login: string; person: Person; showIdeas: boolean }) {
    const mentored = IDEAS.filter((idea) => idea.primaryMentor.login === login || idea.backupMentor.login === login);
    return (
        <article className="site-person">
            <div className="site-person-head">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="site-person-avatar" src={avatarUrl(login, 160)} alt="" width={72} height={72} loading="lazy" />
                <div className="min-w-0">
                    <h3 className="site-person-name">{person.name}</h3>
                    <p className="site-person-role">{person.role}</p>
                    <p className="site-person-badges">
                        {person.mentor && <span className="g-pill">Mentor</span>}
                        {person.admin && <span className="g-pill">Administrator</span>}
                        {DRAFT && <span className="g-pill site-person-proposed">Proposed</span>}
                    </p>
                </div>
            </div>
            <p className="site-person-links">
                <a href={`https://github.com/${login}`}>
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />@{login}
                </a>
                {person.email && (
                    <a href={`mailto:${person.email}`}>
                        <MailIcon />
                        {person.email}
                    </a>
                )}
            </p>
            {showIdeas && mentored.length > 0 && (
                <div className="site-person-ideas">
                    <p className="site-person-label">Mentors</p>
                    <ul>
                        {mentored.map((idea) => {
                            const role = idea.coMentored ? "Co-mentor" : idea.primaryMentor.login === login ? "Primary" : "Backup";
                            return (
                                <li key={idea.slug}>
                                    <Link href={`/ideas/${idea.slug}/`}>{idea.title.split(":")[0]}</Link>
                                    <span className={`site-person-idea-role${role === "Backup" ? "" : " site-person-idea-lead"}`}>{role}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </article>
    );
}

/** The mentors, with their GitHub pictures and the ideas each one mentors. */
export function MentorCards() {
    return (
        <div className="site-people-grid">
            {Object.entries(MENTORS).map(([login, person]) => (
                <PersonCard key={login} login={login} person={person} showIdeas />
            ))}
        </div>
    );
}

/**
 * Google's unmodified GSoC logo, on its own light tile with a plain label
 * above it, and never in a lockup with the Pollinations mark (Google's brand
 * guidelines). Not used as a favicon or social card.
 */
export function GsocMark() {
    return (
        <div className="gsoc-mark">
            <div className="gsoc-tile">
                <p className="gsoc-label">{GSOC_LOGO_LABEL}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={GSOC_LOGO.src} width={GSOC_LOGO.width} height={GSOC_LOGO.height} alt={GSOC_LOGO.alt} decoding="async" />
            </div>
        </div>
    );
}

/** The organisation administrators, with what they are responsible for. */
export function AdminCards() {
    return (
        <section aria-labelledby="administrators" className="flex flex-col gap-4">
            <h2 id="administrators" className="site-section-title">
                Organisation administrators
            </h2>
            <p className="max-w-3xl text-theme-text-soft">
                Administrators handle communication with Google, deadlines, evaluation oversight, mentor cover and any
                concern a contributor raises.
            </p>
            <div className="site-people-grid">
                {ADMINS.map(({ login, ...person }) => (
                    <PersonCard key={login} login={login} person={person} showIdeas={false} />
                ))}
            </div>
        </section>
    );
}

/** The Mentors page: mentors first, then administrators. */
export function People() {
    return (
        <div className="flex flex-col gap-10">
            <section aria-labelledby="mentor-cards" className="flex flex-col gap-4">
                <h2 id="mentor-cards" className="site-section-title">
                    Mentors
                </h2>
                <MentorCards />
            </section>
            <AdminCards />
        </div>
    );
}
