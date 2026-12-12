import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Body, Breadcrumbs, IdeaFacts, IdeaPager, PageIntro, Prose } from "@/components/blocks";
import { IdeaDiagram } from "@/components/graphics";
import { ClosingScene } from "@/components/scenes";
import { Button, ContentHeader } from "@/components/ui";
import { IDEAS, ideaTldr } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return IDEAS.map((idea) => ({ slug: idea.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const idea = IDEAS.find((item) => item.slug === slug);
    if (!idea) return {};
    return pageMetadata({ title: idea.title, description: idea.summary, path: `/ideas/${idea.slug}/` });
}

export default async function IdeaPage({ params }: Props) {
    const { slug } = await params;
    const idea = IDEAS.find((item) => item.slug === slug);
    if (!idea) notFound();
    const [name, ...subtitle] = idea.title.split(":");
    return (
        <article className="site-page">
            <Breadcrumbs trail={[{ href: "/ideas/", label: "Project ideas" }, { label: name }]} />
            <PageIntro
                header={
                    <ContentHeader
                        eyebrow={`Project idea ${idea.order} of ${IDEAS.length} · ${idea.theme}`}
                        title={
                            <>
                                {name}
                                {subtitle.length > 0 && <em>:{subtitle.join(":")}</em>}
                            </>
                        }
                        subtitle={idea.summary}
                        variant="page"
                    />
                }
                tldr={ideaTldr(idea)}
            />
            <IdeaFacts idea={idea} />
            <IdeaDiagram slug={idea.slug} />
            <Body toc={idea.toc}>
                <Prose html={idea.html} />
            </Body>
            <div className="flex flex-wrap gap-3">
                <Button as="a" href="/proposal/" intent="brand" size="lg">
                    Write a proposal for this idea
                </Button>
                <Button as="a" href={`/ideas/${idea.slug}/#warm-up-tasks`} size="lg">
                    Pick a warm-up task
                </Button>
            </div>
            <IdeaPager idea={idea} />
            <ClosingScene />
        </article>
    );
}
