import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { DraftBanner, SiteFooter, SiteHeader } from "@/components/Chrome";
import { SITE_LAUNCHED, SITE_NAME, SITE_URL } from "@/data/site";

const pageCard =
    "flex flex-1 flex-col gap-12 overflow-clip rounded-block bg-surface-block px-5 py-10 max-sm:first:rounded-t-none max-sm:last:rounded-b-none sm:gap-18 sm:px-8 sm:py-16 md:px-18";

/** Apply the saved or system colour mode before the first paint, with pollinations.ai's storage key. */
const colorModeScript = `(() => {
  let mode;
  try { mode = localStorage.getItem("polli-color-mode"); } catch {}
  if (mode !== "light" && mode !== "dark") {
    mode = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (mode === "dark") document.documentElement.classList.add("dark");
})();`;

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    // Light: pollinations.ai's manifest.json. Dark: close to its dark app background.
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#e7e0d2" },
        { media: "(prefers-color-scheme: dark)", color: "#1b1a18" },
    ],
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: "Pollinations at Google Summer of Code 2027", template: `%s · ${SITE_NAME}` },
    description:
        "Pollinations is applying to be a Google Summer of Code 2027 mentoring organisation. Four project ideas, two mentors each, no API keys needed.",
    applicationName: SITE_NAME,
    // The Pollinations icons, copied unchanged from pollinations.ai. Never the GSoC logo.
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/favicon.svg", type: "image/svg+xml" },
            { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
            { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180" },
            { url: "/apple-touch-icon-167x167.png", sizes: "167x167" },
            { url: "/apple-touch-icon-152x152.png", sizes: "152x152" },
        ],
    },
    manifest: "/manifest.webmanifest",
    // The site's own card (public/og-image.png): the Pollinations mark and type, never the GSoC logo.
    openGraph: {
        type: "website",
        siteName: SITE_NAME,
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pollinations is applying to be a Google Summer of Code 2027 mentoring organisation" }],
    },
    twitter: { card: "summary_large_image", images: ["/og-image.png"] },
    // Launch gate: without NEXT_PUBLIC_SITE_LAUNCHED=true every page is noindex, nofollow.
    robots: SITE_LAUNCHED ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        // The colour-mode script adds "dark" before React loads.
        <html lang="en" className="polli-ui-root" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: colorModeScript }} />
            </head>
            <body className="flex min-h-dvh flex-col bg-app-bg font-body text-theme-text-base">
                <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface-block focus:px-4 focus:py-2">
                    Skip to content
                </a>
                <SiteHeader />
                <DraftBanner />
                <div className="site-shell site-page-shell flex flex-1 flex-col sm:mb-6">
                    <main id="main" className={pageCard}>
                        {children}
                    </main>
                </div>
                <SiteFooter />
            </body>
        </html>
    );
}
