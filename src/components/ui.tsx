"use client";

/**
 * The one door to @pollinations/ui. The package ships without "use client"
 * and creates React context when it loads, so server components can't import
 * it directly. Re-exported from here, its components still render to static
 * HTML at build time.
 */
export {
    BrandMark,
    Button,
    ColorModeToggle,
    ContentHeader,
    DiscordIcon,
    GitHubIcon,
    LinkCard,
} from "@pollinations/ui";
