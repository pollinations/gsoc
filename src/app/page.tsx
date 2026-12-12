import { GsocMark, IdeaCards, MarkdownPage } from "@/components/blocks";
import { ApplySteps, IdeasAtAGlance } from "@/components/graphics";
import { Button } from "@/components/ui";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = getPage("home");

export const metadata = pageMetadata({ title: page.title, description: page.description, path: "/" });

export default function Home() {
    return (
        <MarkdownPage
            page={page}
            graphic={
                <>
                    <GsocMark />
                    <div className="flex flex-wrap gap-3">
                        <Button as="a" href="/ideas/" intent="brand" size="lg">
                            See the four ideas
                        </Button>
                        <Button as="a" href="/contributor-guide/" size="lg">
                            How to get started
                        </Button>
                    </div>
                    <ApplySteps />
                    <section aria-labelledby="ideas-at-a-glance" className="flex flex-col gap-4">
                        <h2 id="ideas-at-a-glance" className="site-section-title">
                            The ideas at a glance
                        </h2>
                        <IdeasAtAGlance />
                        <IdeaCards />
                    </section>
                </>
            }
        />
    );
}
