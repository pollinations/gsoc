import { IdeaCards, MarkdownPage } from "@/components/blocks";
import { Button } from "@/components/ui";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("home");

export const metadata = pageMetadata({ title: page.title, description: page.description, path: "/" });

export default function Home() {
    return (
        <MarkdownPage page={page}>
            <div className="flex flex-wrap gap-4">
                <Button as="a" href="/ideas/" intent="brand" size="lg">
                    See the project ideas
                </Button>
                <Button as="a" href="/contributor-guide/" size="lg">
                    How to get started
                </Button>
            </div>
            <IdeaCards />
        </MarkdownPage>
    );
}
