import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IdeaFacts, Prose, Tldr } from "@/components/blocks";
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
    return (
        <article className="flex flex-col gap-10">
            <ContentHeader eyebrow="Project idea · GSoC 2027" title={idea.title} subtitle={idea.summary} variant="page" />
            <Tldr items={ideaTldr(idea)} />
            <IdeaFacts idea={idea} />
            <Prose html={idea.html} />
            <div>
                <Button as="a" href="/proposal/" intent="brand" size="lg">
                    Write a proposal for this idea
                </Button>
            </div>
        </article>
    );
}
