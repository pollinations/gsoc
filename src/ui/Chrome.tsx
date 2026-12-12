import { BrandMark, ColorModeToggle, GitHubIcon, DiscordIcon } from "@pollinations/ui";
import { Link } from "@tanstack/react-router";

// Pages from content/pages, served by the /$page route.
const NAV_PAGES = [
    { page: "contributor-guide", label: "Get started" },
    { page: "proposal", label: "Proposal" },
    { page: "timeline", label: "Timeline" },
    { page: "faq", label: "FAQ" },
] as const;

const linkClass = "text-theme-text-base hover:text-theme-text-strong";
const activeLink = { className: "text-theme-text-strong underline underline-offset-4" };

export function SiteHeader() {
    return (
        <header className="site-shell">
            <div className="site-gutter flex flex-wrap items-center justify-between gap-4 py-5">
                <Link
                    to="/"
                    className="flex items-center gap-3 text-theme-text-strong"
                    aria-label="Pollinations GSoC 2027 home"
                >
                    <BrandMark variant="lockup" className="h-7 w-36" />
                    <span className="font-subheading text-sm text-theme-text-muted">
                        GSoC 2027
                    </span>
                </Link>
                <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <Link to="/ideas" className={linkClass} activeProps={activeLink}>
                        Ideas
                    </Link>
                    {NAV_PAGES.map((item) => (
                        <Link
                            key={item.page}
                            to="/$page"
                            params={{ page: item.page }}
                            className={linkClass}
                            activeProps={activeLink}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <ColorModeToggle />
                </nav>
            </div>
        </header>
    );
}

export function SiteFooter() {
    return (
        <footer className="site-shell">
            <div className="site-gutter flex flex-col gap-4 pt-10 pb-14 text-sm text-theme-text-muted">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link to="/$page" params={{ page: "ai-policy" }} className="hover:text-theme-text-strong">AI policy</Link>
                    <Link to="/$page" params={{ page: "mentors" }} className="hover:text-theme-text-strong">Mentors</Link>
                    <a
                        href="https://github.com/pollinations/gsoc"
                        className="inline-flex items-center gap-2 hover:text-theme-text-strong"
                    >
                        <GitHubIcon className="size-4" aria-hidden="true" />
                        Source on GitHub
                    </a>
                    <a
                        href="https://discord.gg/k9F7SyTgqn"
                        className="inline-flex items-center gap-2 hover:text-theme-text-strong"
                    >
                        <DiscordIcon className="size-4" aria-hidden="true" />
                        Discord
                    </a>
                    <a href="https://pollinations.ai" className="hover:text-theme-text-strong">
                        pollinations.ai
                    </a>
                </div>
                <p className="max-w-2xl">
                    Pollinations is applying to be a mentoring organisation for
                    Google Summer of Code 2027. Google Summer of Code and the
                    GSoC logo are trademarks of Google LLC. Pollinations is not
                    affiliated with or endorsed by Google.
                </p>
            </div>
        </footer>
    );
}
