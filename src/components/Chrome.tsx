import Link from "next/link";
import {
    DISCORD_URL,
    DRAFT,
    DRAFT_NOTICE,
    FOOTER_LINKS,
    GSOC_REPO_URL,
    GSOC_TRADEMARK_NOTICE,
    NAV,
    POLLINATIONS_URL,
} from "@/data/site";
import { BrandMark, ColorModeToggle, DiscordIcon, GitHubIcon } from "./ui";

const navLink = "rounded-full px-3 py-1.5 text-sm text-theme-text-base hover:bg-theme-bg-active";

export function SiteHeader() {
    return (
        <header className="site-shell flex flex-wrap items-center justify-between gap-4 py-5">
            <Link href="/" className="flex items-center gap-3" aria-label="Pollinations GSoC 2027, home">
                <BrandMark variant="lockup" className="h-7 w-auto" />
                <span className="font-subheading text-sm text-theme-text-muted">GSoC 2027</span>
            </Link>
            <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
                {NAV.map((item) => (
                    <Link key={item.href} href={item.href} className={navLink}>
                        {item.label}
                    </Link>
                ))}
                <ColorModeToggle />
            </nav>
        </header>
    );
}

export function DraftBanner() {
    if (!DRAFT) return null;
    return (
        <div className="site-shell site-page-shell mb-3">
            <p role="note" className="rounded-block border border-theme-border px-5 py-3 text-sm sm:px-8 md:px-18">
                <strong>Draft, December 2026.</strong> {DRAFT_NOTICE}
            </p>
        </div>
    );
}

export function SiteFooter() {
    return (
        <footer className="site-shell flex flex-col gap-4 py-10 text-sm text-theme-text-muted">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {[...NAV, ...FOOTER_LINKS].map((item) => (
                    <Link key={item.href} href={item.href} className="hover:text-theme-text-strong">
                        {item.label}
                    </Link>
                ))}
                <a href={GSOC_REPO_URL} className="inline-flex items-center gap-1.5 hover:text-theme-text-strong">
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
                <a href={DISCORD_URL} className="inline-flex items-center gap-1.5 hover:text-theme-text-strong">
                    <DiscordIcon className="h-4 w-4" aria-hidden="true" /> Discord
                </a>
                <a href={POLLINATIONS_URL} className="hover:text-theme-text-strong">
                    pollinations.ai
                </a>
            </nav>
            <p>Pollinations is applying to be a mentoring organisation for Google Summer of Code 2027.</p>
            <p>{GSOC_TRADEMARK_NOTICE}</p>
        </footer>
    );
}
