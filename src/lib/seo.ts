import type { Metadata } from "next";
import { SITE_NAME } from "@/data/site";

const MAX_TITLE = 60;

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
        openGraph: { type: "website", siteName: SITE_NAME, locale: "en_GB", title: fullTitle, description, url: path },
        twitter: { card: "summary", title: fullTitle, description },
    };
}
