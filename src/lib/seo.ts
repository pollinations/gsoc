import type { Metadata } from "next";
import { SITE_NAME } from "@/data/site";

const MAX_TITLE = 60;

/** public/og-image.png: the Pollinations mark and type, never the GSoC logo. */
export const SOCIAL_CARD = {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Pollinations is applying to be a Google Summer of Code 2027 mentoring organisation",
} as const;

/**
 * Metadata for one page, as on gsoc.elixpo.com: the site name is added to the
 * title only while the whole title fits in 60 characters.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
    const withSite = `${title} · ${SITE_NAME}`;
    const fullTitle = title.includes("Pollinations") || withSite.length > MAX_TITLE ? title : withSite;
    return {
        title: { absolute: fullTitle },
        description,
        alternates: { canonical: path },
        // Next replaces the layout's openGraph with this one, so the card is repeated here.
        openGraph: { type: "website", siteName: SITE_NAME, locale: "en_GB", title: fullTitle, description, url: path, images: [SOCIAL_CARD] },
        twitter: { card: "summary_large_image", title: fullTitle, description, images: [SOCIAL_CARD.url] },
    };
}
