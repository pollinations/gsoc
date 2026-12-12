import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownPage, People } from "@/components/blocks";
import { PAGE_GRAPHICS } from "@/components/graphics";
import { PAGES } from "@/lib/content";
import { CONTENT_PAGE_SLUGS } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

/** Every other file in content/pages, at /<file name>/: /faq/, /timeline/, ... */
type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return CONTENT_PAGE_SLUGS.map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = PAGES[(await params).page];
    if (!page) return {};
    return pageMetadata({ title: page.title, description: page.description, path: `/${page.slug}/` });
}

export default async function ContentPage({ params }: Props) {
    const slug = (await params).page;
    const page = CONTENT_PAGE_SLUGS.includes(slug) ? PAGES[slug] : undefined;
    if (!page) notFound();
    const graphic = PAGE_GRAPHICS[slug]?.();
    // About and Timeline lead with their diagram; the TL;DR follows as a row of points.
    const graphicFirst = slug === "about" || slug === "timeline";
    const scene = slug === "about" ? "apps-hero" : slug === "timeline" ? "home-quests" : undefined;
    return (
        <MarkdownPage page={page} graphic={slug === "mentors" ? <People /> : graphic} graphicFirst={graphicFirst} scene={scene} />
    );
}
