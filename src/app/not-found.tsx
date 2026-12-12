import type { Metadata } from "next";
import { ClosingScene, HeroScene } from "@/components/scenes";
import { Button, ContentHeader } from "@/components/ui";

export const metadata: Metadata = {
    title: { absolute: "Page not found" },
    description: "This page does not exist on the Pollinations Google Summer of Code site.",
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <article className="site-page">
            <HeroScene scene="community-hero" compact>
                <ContentHeader
                    eyebrow="404"
                    title="That page flew away."
                    subtitle="The link may be outdated, or the page may have moved."
                    variant="page"
                />
                <div>
                    <Button as="a" href="/" intent="brand" size="lg">
                        Back to the GSoC home
                    </Button>
                </div>
            </HeroScene>
            <ClosingScene />
        </article>
    );
}
