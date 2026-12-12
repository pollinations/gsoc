import Link from "next/link";
import { Body, GsocMark, HeadingText, IdeaCards, Prose, Tldr, WhatNext } from "@/components/blocks";
import { ApplySteps, IdeasAtAGlance } from "@/components/graphics";
import { ClosingScene, HeroScene } from "@/components/scenes";
import { Button, ContentHeader } from "@/components/ui";
import { KEY_DATES } from "@/data/site";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("home");

export const metadata = pageMetadata({ title: page.title, description: page.description, path: "/" });

export default function Home() {
    return (
        <article className="site-page">
            <HeroScene
                compact
                actions={
                    <>
                        <div className="flex flex-wrap gap-3">
                            <Button as="a" href="/ideas/" intent="brand" size="lg">
                                See the four ideas
                            </Button>
                            <Button as="a" href="/contributor-guide/" size="lg">
                                How to get started
                            </Button>
                        </div>
                        <GsocMark />
                    </>
                }
            >
                <ContentHeader
                    eyebrow="Google Summer of Code 2027"
                    title={<HeadingText value={page.heading} />}
                    subtitle={page.lead || undefined}
                    variant="page"
                />
            </HeroScene>

            <Tldr items={page.tldr} layout="grid" />

            <section aria-labelledby="key-dates" className="site-section">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 id="key-dates" className="site-section-title">
                        Key dates
                    </h2>
                    <Link href="/timeline/" className="home-dates-link">
                        Full timeline →
                    </Link>
                </div>
                <ol className="home-timeline">
                    {KEY_DATES.map((item, index) => (
                        <li key={item.date} className={index === 0 ? "home-timeline-now" : undefined}>
                            <span className="home-timeline-dot" aria-hidden="true" />
                            <span className="home-timeline-date">{item.date}</span>
                            <span className="home-timeline-what">{item.what}</span>
                        </li>
                    ))}
                </ol>
            </section>

            <section aria-labelledby="how-to-apply" className="site-section">
                <h2 id="how-to-apply" className="site-section-title">
                    How to apply, in five steps
                </h2>
                <ApplySteps />
            </section>

            <section aria-labelledby="ideas-at-a-glance" className="site-section">
                <h2 id="ideas-at-a-glance" className="site-section-title">
                    The ideas at a glance
                </h2>
                <IdeasAtAGlance />
                <IdeaCards />
            </section>

            <Body toc={page.toc}>
                <Prose html={page.html} />
            </Body>
            <WhatNext next={page.next} />
            <ClosingScene />
        </article>
    );
}
