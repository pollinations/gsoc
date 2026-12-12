import type { ReactNode } from "react";
import { avatarUrl, IDEAS, type Idea } from "@/lib/content";

/**
 * Infographics. Lists stay HTML (they reflow on phones and read as lists);
 * flows and the timeline are SVG. Colours come only from the --polli-*
 * theme tokens (see .g-* in globals.css), so every graphic follows the light
 * and dark themes. Each one has a caption and a text alternative.
 */

/** A wide graphic that scrolls sideways on phones; focusable so the keyboard can scroll it. */
function Scroll({ label, children }: { label: string; children: ReactNode }) {
    return (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable.
        <div className="g-scroll" role="region" tabIndex={0} aria-label={`${label} (scrolls sideways on small screens)`}>
            {children}
        </div>
    );
}

function Figure({ caption, children, wide = false }: { caption: string; children: ReactNode; wide?: boolean }) {
    return (
        <figure className={`site-figure ${wide ? "site-figure-wide" : ""}`}>
            {children}
            <figcaption>{caption}</figcaption>
        </figure>
    );
}

/* ------------------------------------------------------------------ */
/* How to apply: five steps                                            */
/* ------------------------------------------------------------------ */

const STEPS = [
    { title: "Choose an idea", detail: "Read one idea page to the end.", href: "/ideas/" },
    { title: "Set up the code", detail: "From a clean checkout. No keys.", href: "/warm-up/" },
    { title: "Do a warm-up task", detail: "Small, real and reviewed.", href: "/warm-up/" },
    { title: "Open a pull request", detail: "Respond to review.", href: "/contributor-guide/" },
    { title: "Submit a proposal", detail: "15–30 March 2027, on the GSoC site.", href: "/proposal/" },
];

export function ApplySteps() {
    return (
        <Figure caption="The five steps from first look to application." wide>
            <ol className="g-flow">
                {STEPS.map((step, index) => (
                    <li key={step.title} className="g-flow-step">
                        <span className="g-flow-head" aria-hidden="true">
                            <span className="g-step-number">{index + 1}</span>
                            {index < STEPS.length - 1 && <span className="g-flow-line" />}
                        </span>
                        <span className="g-flow-body">
                            <a href={step.href} className="g-step-title">
                                {step.title}
                            </a>
                            <span className="g-step-detail">{step.detail}</span>
                        </span>
                    </li>
                ))}
            </ol>
        </Figure>
    );
}

/* ------------------------------------------------------------------ */
/* Ideas at a glance: size bars, difficulty and mentors                */
/* ------------------------------------------------------------------ */

const MAX_HOURS = 350;

function Avatar({ login, name }: { login: string; name: string }) {
    return (
        // A plain <img>: the site is a static export and the picture comes from GitHub.
        // eslint-disable-next-line @next/next/no-img-element
        <img className="g-avatar" src={avatarUrl(login, 64)} alt={name} title={name} width={28} height={28} loading="lazy" />
    );
}

function core(idea: Idea) {
    // Drop-in Ready defines a 175-hour core inside its 350 hours.
    return idea.sizeHours === 350 ? 175 : undefined;
}

const SCALE = [90, 175, 350];

export function IdeasAtAGlance() {
    return (
        <Figure
            caption={`The ${IDEAS.length} ideas by size, on one scale of hours. The lighter part of the 350-hour bar is the extension beyond its 175-hour core.`}
            wide
        >
            <div className="g-glance" role="table" aria-label="The project ideas at a glance">
                <div className="g-glance-row g-glance-head" role="row">
                    <span role="columnheader">Idea</span>
                    <span role="columnheader" className="g-glance-scale">
                        <span className="sr-only">Size in hours</span>
                        <span aria-hidden="true">0 h</span>
                        {SCALE.map((hours) => (
                            <span key={hours} aria-hidden="true" className="g-glance-tick" style={{ left: `${(hours / MAX_HOURS) * 100}%` }}>
                                {hours}
                            </span>
                        ))}
                    </span>
                    <span role="columnheader">Difficulty</span>
                    <span role="columnheader">Proposed mentors</span>
                </div>
                {IDEAS.map((idea) => {
                    const coreHours = core(idea);
                    return (
                        <div key={idea.slug} className="g-glance-row" role="row">
                            <span role="cell" className="flex flex-col">
                                <a href={`/ideas/${idea.slug}/`} className="g-glance-title">
                                    {idea.title.split(":")[0]}
                                </a>
                                <span className="text-sm text-theme-text-muted">{idea.theme}</span>
                            </span>
                            <span role="cell" className="g-glance-size">
                                <span className="g-glance-bar" aria-hidden="true">
                                    <span
                                        className={`g-bar-full ${coreHours ? "" : "g-bar-solid"}`}
                                        style={{ width: `${(idea.sizeHours / MAX_HOURS) * 100}%` }}
                                    >
                                        {coreHours && <span className="g-bar-core" style={{ width: `${(coreHours / idea.sizeHours) * 100}%` }} />}
                                    </span>
                                </span>
                                <span className="g-glance-meta">
                                    {idea.sizeHours} hours{coreHours ? ` (${coreHours}-hour core)` : ""}
                                </span>
                            </span>
                            <span role="cell">
                                <span className={`g-pill g-pill-${idea.difficulty.toLowerCase()}`}>{idea.difficulty}</span>
                            </span>
                            <span role="cell" className="g-glance-people">
                                <span className="g-glance-mentors">
                                    <Avatar login={idea.primaryMentor.login} name={idea.primaryMentor.name} />
                                    <Avatar login={idea.backupMentor.login} name={idea.backupMentor.name} />
                                </span>
                                <span className="text-sm text-theme-text-soft">
                                    {idea.primaryMentor.name.split(" ")[0]} and {idea.backupMentor.name.split(" ")[0]}
                                </span>
                            </span>
                        </div>
                    );
                })}
            </div>
        </Figure>
    );
}

/* ------------------------------------------------------------------ */
/* Flow diagrams                                                       */
/* ------------------------------------------------------------------ */

type FlowNode = { label: string; kind?: "accent" | "dashed" | "plain" };
type FlowColumn = { heading: string; nodes: FlowNode[] };

const COL_W = 200;
const NODE_W = 160;
const NODE_H = 54;
const GAP = 14;
const TOP = 46;

/** Boxes in columns, with an arrow between neighbouring columns. Labels split on "\n". */
function Flow({ columns, label }: { columns: FlowColumn[]; label: string }) {
    const tallest = Math.max(...columns.map((column) => column.nodes.length));
    const height = TOP + tallest * (NODE_H + GAP) + 10;
    const width = columns.length * COL_W;
    const middle = TOP + (tallest * (NODE_H + GAP) - GAP) / 2;
    const top = (count: number) => middle - (count * (NODE_H + GAP) - GAP) / 2;
    return (
        <Scroll label="Diagram">
            <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="g-svg" style={{ minWidth: Math.min(width, 640) }}>
                <title>{label}</title>
                <defs>
                    <marker id="g-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                        <path d="M0,0 L10,5 L0,10 z" className="g-arrowhead" />
                    </marker>
                </defs>
                {columns.map((column, ci) => {
                    const x = ci * COL_W + (COL_W - NODE_W) / 2;
                    const y0 = top(column.nodes.length);
                    return (
                        <g key={column.heading}>
                            <text x={ci * COL_W + COL_W / 2} y={20} textAnchor="middle" className="g-heading">
                                {column.heading}
                            </text>
                            {column.nodes.map((node, ni) => {
                                const y = y0 + ni * (NODE_H + GAP);
                                const lines = node.label.split("\n");
                                return (
                                    <g key={node.label}>
                                        <rect x={x} y={y} width={NODE_W} height={NODE_H} rx={10} className={`g-node g-node-${node.kind ?? "plain"}`} />
                                        {lines.map((line, li) => (
                                            <text
                                                key={line}
                                                x={x + NODE_W / 2}
                                                y={y + NODE_H / 2 + (li - (lines.length - 1) / 2) * 16 + 5}
                                                textAnchor="middle"
                                                className={li === 0 ? "g-label" : "g-sublabel"}
                                            >
                                                {line}
                                            </text>
                                        ))}
                                    </g>
                                );
                            })}
                            {ci < columns.length - 1 && (
                                <line
                                    x1={ci * COL_W + (COL_W + NODE_W) / 2 + 4}
                                    y1={middle}
                                    x2={(ci + 1) * COL_W + (COL_W - NODE_W) / 2 - 6}
                                    y2={middle}
                                    className="g-link"
                                    markerEnd="url(#g-arrow)"
                                />
                            )}
                        </g>
                    );
                })}
            </svg>
        </Scroll>
    );
}

export function EcosystemMap() {
    return (
        <Figure
            caption="How developers reach Pollinations. Highlighted boxes are code the project ideas change. Dashed boxes are other companies' SDKs, which Drop-in Ready tests against Pollinations."
            wide
        >
            <Flow
                label="Developers build apps and agents, listed in the app catalog. They call gen.pollinations.ai through the Pollinations SDK, the polli CLI, the MCP server, or the official OpenAI and Anthropic SDKs. Gen routes requests to AI models."
                columns={[
                    {
                        heading: "Developers",
                        nodes: [{ label: "Their apps\nand agents" }, { label: "App catalog\n1,000+ apps", kind: "accent" }],
                    },
                    {
                        heading: "Clients",
                        nodes: [
                            { label: "@pollinations/sdk", kind: "accent" },
                            { label: "polli CLI", kind: "accent" },
                            { label: "MCP server", kind: "accent" },
                            { label: "OpenAI and\nAnthropic SDKs", kind: "dashed" },
                        ],
                    },
                    { heading: "The API", nodes: [{ label: "gen.pollinations.ai\ntext, image, audio, video", kind: "accent" }] },
                    { heading: "Models", nodes: [{ label: "AI models\nfrom many providers" }] },
                ]}
            />
        </Figure>
    );
}

const IDEA_FLOWS: Record<string, { caption: string; label: string; columns: FlowColumn[] }> = {
    "drop-in-ready": {
        caption: "The official SDKs call gen exactly as they would call OpenAI or Anthropic. Gen replays recorded provider replies, so no key is needed. If the SDK accepts the result, the test passes.",
        label: "The official openai and Anthropic SDKs call gen's three compatible endpoints. Adapters translate the request, and recorded provider responses replace live calls.",
        columns: [
            { heading: "Test oracle", nodes: [{ label: "openai SDK", kind: "accent" }, { label: "@anthropic-ai/sdk", kind: "accent" }, { label: "Vercel AI SDK\n350 h version", kind: "dashed" }] },
            { heading: "Endpoints", nodes: [{ label: "/v1/chat/completions" }, { label: "/v1/responses" }, { label: "/v1/messages" }] },
            { heading: "Gen", nodes: [{ label: "Adapters\ntranslate shapes" }] },
            { heading: "Providers", nodes: [{ label: "Recorded replies\nreplay-only", kind: "accent" }] },
        ],
    },
    "one-spec-every-client": {
        caption: "One set of cases feeds all three of Pollinations' own clients. A client that drifts from the API fails in CI.",
        label: "Cases derived from /openapi.json, plus hand-written cases, run in the test suites of the SDK, the CLI and the MCP server, and CI fails on drift.",
        columns: [
            { heading: "Source", nodes: [{ label: "/openapi.json\nfrom gen" }, { label: "Hand-written cases\nsign-in, exit codes" }] },
            { heading: "Shared", nodes: [{ label: "One set of\nrequest/response cases", kind: "accent" }] },
            { heading: "Clients", nodes: [{ label: "SDK" }, { label: "polli CLI" }, { label: "MCP server" }] },
            { heading: "Result", nodes: [{ label: "CI fails\non drift", kind: "accent" }] },
        ],
    },
    "trusted-app-catalog": {
        caption: "The path of an app submission. The project measures the parser and the pre-review with a replay set of past submissions, and adds a scheduled health check after publishing.",
        label: "An app submission goes from the GitHub issue form to the parser, the validator, the AI pre-review and a maintainer, then into the catalog, where a scheduled health check flags broken apps.",
        columns: [
            { heading: "Submit", nodes: [{ label: "Issue form" }] },
            { heading: "Parse", nodes: [{ label: "Form parser\nmeasured", kind: "accent" }] },
            { heading: "Check", nodes: [{ label: "Validator" }, { label: "AI pre-review\nscored offline", kind: "accent" }] },
            { heading: "Decide", nodes: [{ label: "Maintainer\nfinal call" }] },
            { heading: "Publish", nodes: [{ label: "Catalog\napp.json" }, { label: "Health check\nscheduled", kind: "accent" }] },
        ],
    },
};

const PLATFORMS = ["Linux", "macOS", "Windows"] as const;
const SUITES = [
    { name: "SDK", stretch: false },
    { name: "polli CLI", stretch: false },
    { name: "MCP server", stretch: false },
    { name: "gen and enter", stretch: true },
];

function PlatformMatrix() {
    return (
        <Figure caption="Where the tests run today, and the goal. Linux runs on every pull request; the project adds a scheduled run on macOS and Windows. gen and enter are a stretch goal.">
            <Scroll label="Platform matrix">
                <table className="g-matrix">
                    <thead>
                        <tr>
                            <th scope="col">Test suite</th>
                            {PLATFORMS.map((platform) => (
                                <th key={platform} scope="col">
                                    {platform}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {SUITES.map((suite) => (
                            <tr key={suite.name}>
                                <th scope="row">{suite.name}</th>
                                {PLATFORMS.map((platform) =>
                                    platform === "Linux" ? (
                                        <td key={platform}>
                                            <span className="g-cell g-cell-done">Today, in CI</span>
                                        </td>
                                    ) : (
                                        <td key={platform}>
                                            <span className={`g-cell ${suite.stretch ? "g-cell-stretch" : "g-cell-goal"}`}>
                                                {suite.stretch ? "Stretch goal" : "Goal"}
                                            </span>
                                        </td>
                                    ),
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Scroll>
        </Figure>
    );
}

/** The diagram for an idea page, if it has one. */
export function IdeaDiagram({ slug }: { slug: string }) {
    if (slug === "build-anywhere") return <PlatformMatrix />;
    const flow = IDEA_FLOWS[slug];
    if (!flow) return null;
    return (
        <Figure caption={flow.caption} wide>
            <Flow columns={flow.columns} label={flow.label} />
        </Figure>
    );
}

/* ------------------------------------------------------------------ */
/* Timeline                                                            */
/* ------------------------------------------------------------------ */

const YEAR_START = Date.UTC(2027, 0, 1);
const YEAR_END = Date.UTC(2027, 10, 15);
const day = (month: number, date: number) => Date.UTC(2027, month - 1, date);

const PERIODS = [
    { label: "Organisations apply", from: day(1, 18), to: day(2, 2), row: 0 },
    { label: "Contributors apply", from: day(3, 15), to: day(3, 30), row: 0, accent: true },
    { label: "Community bonding", from: day(4, 29), to: day(5, 23), row: 1 },
    { label: "Coding", from: day(5, 24), to: day(8, 23), row: 0, accent: true },
    { label: "Extended projects", from: day(8, 23), to: day(11, 1), row: 1, dashed: true },
];

const MILESTONES = [
    { label: "18 Feb: organisations announced", at: day(2, 18) },
    { label: "29 Apr: contributors announced", at: day(4, 29) },
    { label: "5–9 Jul: midterm", at: day(7, 5) },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

export function TimelineGraphic() {
    const width = 960;
    const left = 20;
    const right = width - 20;
    const x = (time: number) => left + ((time - YEAR_START) / (YEAR_END - YEAR_START)) * (right - left);
    const rowY = (row: number) => 70 + row * 44;
    return (
        <Figure caption="GSoC 2027 at a glance, from Google's official timeline. Highlighted: when you apply, and when you code." wide>
            <Scroll label="Timeline">
                <svg
                    viewBox={`0 0 ${width} 250`}
                    role="img"
                    aria-label="Organisations apply 18 January to 2 February 2027. Organisations are announced on 18 February. Contributors apply 15 to 30 March. Contributors are announced on 29 April. Community bonding runs to 23 May. Coding runs from 24 May to 23 August, with the midterm on 5 to 9 July. Extended projects can run until 1 November."
                    className="g-svg"
                    style={{ minWidth: 720 }}
                >
                    <title>GSoC 2027 timeline</title>
                    {MONTHS.map((month, index) => {
                        const at = x(Date.UTC(2027, index, 1));
                        return (
                            <g key={month}>
                                <line x1={at} y1={40} x2={at} y2={170} className="g-grid" />
                                <text x={at + 4} y={30} className="g-heading">
                                    {month}
                                </text>
                            </g>
                        );
                    })}
                    {PERIODS.map((period) => (
                        <g key={period.label}>
                            <rect
                                x={x(period.from)}
                                y={rowY(period.row)}
                                width={Math.max(x(period.to) - x(period.from), 6)}
                                height={28}
                                rx={8}
                                className={`g-node ${period.accent ? "g-node-accent" : period.dashed ? "g-node-dashed" : "g-node-plain"}`}
                            />
                            {/* Wide bars hold their label; short ones put it underneath. */}
                            <text
                                x={x(period.from) + (x(period.to) - x(period.from) > 120 ? 10 : 0)}
                                y={rowY(period.row) + (x(period.to) - x(period.from) > 120 ? 19 : 28 + 15)}
                                className="g-label"
                                textAnchor="start"
                            >
                                {period.label}
                            </text>
                        </g>
                    ))}
                    {MILESTONES.map((milestone, index) => {
                        const at = x(milestone.at);
                        const y = 192 + index * 18;
                        // A dot on the month axis, and the same dot in the label rows below the bars.
                        return (
                            <g key={milestone.label}>
                                <circle cx={at} cy={46} r={5} className="g-milestone" />
                                <circle cx={at} cy={y} r={4} className="g-milestone" />
                                <text x={at + 9} y={y + 4} className="g-sublabel">
                                    {milestone.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </Scroll>
        </Figure>
    );
}

/** Graphics shown on a content page, by page slug. */
export const PAGE_GRAPHICS: Record<string, () => ReactNode> = {
    home: () => <ApplySteps />,
    ideas: () => <IdeasAtAGlance />,
    about: () => <EcosystemMap />,
    timeline: () => <TimelineGraphic />,
};
