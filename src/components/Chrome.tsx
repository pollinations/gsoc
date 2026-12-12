import Link from "next/link";
import {
    CONTACT_EMAIL,
    CONTENT_REVIEWED,
    DISCORD_URL,
    DRAFT,
    DRAFT_NOTICE,
    FOOTER_GROUPS,
    GSOC_REPO_URL,
    GSOC_TRADEMARK_NOTICE,
    POLLINATIONS_URL,
} from "@/data/site";
import { SiteNav } from "./SiteNav";
import { ThemeToggle } from "./ThemeToggle";
import { BrandMark, DiscordIcon, GitHubIcon } from "./ui";

export function SiteHeader() {
    return (
        // A full-width bar that stays at the top on a blurred backdrop; the menus open above the page.
        <header className="site-header-bar">
          <div className="site-shell site-header">
            <Link href="/" className="site-brand" aria-label="Pollinations GSoC 2027, home">
                {/* BrandMark is a CSS mask, so it needs an explicit size. It always
                    sets display: block, so the wrappers decide which one shows. */}
                <span className="sm:hidden">
                    <BrandMark variant="mark" className="h-8 w-8" />
                </span>
                <span className="hidden sm:block">
                    <BrandMark variant="lockup" className="h-7 w-[180px]" />
                </span>
                <span className="site-brand-tag">GSoC 2027</span>
            </Link>
            <div className="flex items-center gap-1">
                <SiteNav />
                <div className="site-theme" title="Light or dark theme">
                    <ThemeToggle />
                </div>
            </div>
          </div>
        </header>
    );
}

export function DraftBanner() {
    if (!DRAFT) return null;
    return (
        <div className="site-shell site-page-shell mb-3">
            <p role="note" className="site-draft">
                <span className="site-draft-tag">Draft</span>
                <span>{DRAFT_NOTICE}</span>
            </p>
        </div>
    );
}

const REVIEWED = new Date(`${CONTENT_REVIEWED}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
});

export function SiteFooter() {
    return (
        <footer className="site-shell site-footer">
            <div className="site-footer-top">
                <div className="site-footer-brand">
                    <Link href="/" aria-label="Pollinations GSoC 2027, home" className="w-fit text-theme-text-strong">
                        <BrandMark variant="lockup" className="h-7 w-[180px]" />
                    </Link>
                    <p>Pollinations is applying to be a mentoring organisation for Google Summer of Code 2027.</p>
                    <p className="flex flex-wrap gap-4">
                        <a href={GSOC_REPO_URL} className="site-footer-icon">
                            <GitHubIcon className="h-4 w-4" aria-hidden="true" /> GitHub
                        </a>
                        <a href={DISCORD_URL} className="site-footer-icon">
                            <DiscordIcon className="h-4 w-4" aria-hidden="true" /> Discord
                        </a>
                        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    </p>
                </div>
                <nav aria-label="Site map" className="site-footer-map">
                    {FOOTER_GROUPS.map((group) => (
                        <div key={group.label}>
                            <p className="site-footer-group">{group.label}</p>
                            <ul>
                                {group.items.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href}>{item.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </div>
            <div className="site-footer-bottom">
                <p>{GSOC_TRADEMARK_NOTICE}</p>
                <p>
                    Content reviewed {REVIEWED}. Built from{" "}
                    <a href={GSOC_REPO_URL}>pollinations/gsoc</a>. Part of <a href={POLLINATIONS_URL}>pollinations.ai</a>.
                </p>
            </div>
        </footer>
    );
}
