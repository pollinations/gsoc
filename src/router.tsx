import { Button, ContentHeader, cn } from "@pollinations/ui";
import {
    createRootRoute,
    createRoute,
    createRouter,
    Outlet,
} from "@tanstack/react-router";
import { DRAFT, ideas, pages, text } from "./content";
import { SiteFooter, SiteHeader } from "./ui/Chrome";
import { Markdown } from "./ui/Markdown";
import { IdeaCards, IdeaFacts, ideaTldr, MarkdownPage, Tldr, useTitle } from "./ui/Page";

const pageCardClassName =
    "flex flex-col gap-12 overflow-clip rounded-block bg-surface-block px-5 py-10 max-sm:first:rounded-t-none max-sm:last:rounded-b-none sm:gap-18 sm:px-8 sm:py-16 md:px-18";

const rootRoute = createRootRoute({
    component: () => (
        <div className="flex min-h-dvh flex-col bg-app-bg font-body text-theme-text-base">
            <SiteHeader />
            {DRAFT && (
                <div className="site-shell site-page-shell mb-3">
                    <p
                        role="note"
                        className="rounded-block border border-theme-border px-5 py-3 text-sm sm:px-8 md:px-18"
                    >
                        <strong>Draft, December 2026.</strong> Pollinations is preparing its
                        application. The ideas and mentors on this site are proposals and are not
                        yet confirmed.
                    </p>
                </div>
            )}
            <div className="site-shell site-page-shell flex flex-1 flex-col sm:mb-6">
                <main className={cn("flex flex-1 flex-col", pageCardClassName)}>
                    <Outlet />
                </main>
            </div>
            <SiteFooter />
        </div>
    ),
    notFoundComponent: NotFound,
});

function NotFound() {
    useTitle("Page not found", undefined, true);
    return (
        <section className="flex flex-col gap-8">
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
        </section>
    );
}

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => (
        <MarkdownPage doc={pages.home}>
            <div className="flex flex-wrap gap-4">
                <Button as="a" href="/ideas" intent="brand" size="lg">
                    See the project ideas
                </Button>
                <Button as="a" href="/contributor-guide" size="lg">
                    How to get started
                </Button>
            </div>
            <IdeaCards />
        </MarkdownPage>
    ),
});

const ideasRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/ideas",
    component: () => (
        <MarkdownPage doc={pages.ideas}>
            <IdeaCards />
        </MarkdownPage>
    ),
});

const ideaRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/ideas/$slug",
    component: IdeaPage,
});

function IdeaPage() {
    const { slug } = ideaRoute.useParams();
    const idea = ideas.find((item) => item.slug === slug);
    useTitle(
        idea ? text(idea.data.title) : "Page not found",
        idea ? text(idea.data.summary) : undefined,
        !idea,
    );
    if (!idea) return <NotFound />;
    return (
        <article className="flex flex-col gap-10">
            <ContentHeader
                eyebrow="Project idea · GSoC 2027"
                title={text(idea.data.title)}
                subtitle={text(idea.data.summary)}
                variant="page"
            />
            <Tldr items={ideaTldr(idea)} />
            <IdeaFacts idea={idea} />
            <Markdown className="max-w-3xl">{idea.body}</Markdown>
            <div>
                <Button as="a" href="/proposal" intent="brand" size="lg">
                    Write a proposal for this idea
                </Button>
            </div>
        </article>
    );
}

// Every other page in content/pages, by file name: /faq, /timeline, ...
const pageRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/$page",
    component: ContentPage,
});

function ContentPage() {
    const { page } = pageRoute.useParams();
    const doc = pages[page];
    if (!doc || page === "home") return <NotFound />;
    return <MarkdownPage doc={doc} />;
}

const routeTree = rootRoute.addChildren([homeRoute, ideasRoute, ideaRoute, pageRoute]);

export const router = createRouter({ routeTree, trailingSlash: "never" });

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router;
    }
}
