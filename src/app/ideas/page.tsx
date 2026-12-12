import { IdeaCards, MarkdownPage } from "@/components/blocks";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("ideas");

export const metadata = pageMetadata({ title: page.title, description: page.description, path: "/ideas/" });

export default function Ideas() {
    return (
        <MarkdownPage page={page}>
            <IdeaCards />
        </MarkdownPage>
    );
}
