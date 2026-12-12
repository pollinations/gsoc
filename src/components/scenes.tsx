import type { ReactNode } from "react";

/**
 * Painted scenes from pollinations.ai (public/art/, copied unchanged from
 * pollinations/pollinations, MIT). Each scene has a day picture for the light
 * theme and a night picture for the dark one; CSS in globals.css shows the
 * one that matches the theme, so the header toggle switches them instantly.
 * The pictures are decoration only (alt="").
 */
export type Scene = "home-hero" | "apps-hero" | "play-hero" | "community-hero" | "home-quests" | "community-closing";

/** The scene beside each page's title, by page group. Anything not listed uses the notice board. */
const PAGE_SCENES: Record<string, Scene> = {
    about: "apps-hero",
    "why-pollinations": "apps-hero",
    ideas: "play-hero",
    "contributor-guide": "home-quests",
    "warm-up": "home-quests",
    proposal: "home-quests",
    selection: "home-quests",
    timeline: "home-quests",
    "ai-policy": "home-quests",
};

export function sceneFor(slug: string): Scene {
    return PAGE_SCENES[slug] ?? "community-hero";
}

function ScenePicture({ scene, className, eager = false }: { scene: Scene; className: string; eager?: boolean }) {
    return (
        <>
            {(["day", "night"] as const).map((light) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    key={light}
                    src={`/art/${scene}-${light}.webp`}
                    srcSet={`/art/${scene}-${light}-1024.webp 1024w, /art/${scene}-${light}.webp 2048w`}
                    sizes="(max-width: 1240px) 100vw, 1240px"
                    alt=""
                    aria-hidden="true"
                    width={2048}
                    height={854}
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                    className={`${className} scene-${light}`}
                />
            ))}
        </>
    );
}

/**
 * The home page hero. Wide screens: the copy on the left and the scene on
 * the right half, its edges faded into the page card so the picture has no
 * visible border. Narrower screens: the whole panorama above the copy.
 * It bleeds to the edges of the page card, so it must be the card's first child.
 * Inner pages (About, Timeline) use it compact, with their own scene.
 */
export function HeroScene({
    children,
    actions,
    scene = "home-hero",
    compact = false,
}: {
    children: ReactNode;
    actions?: ReactNode;
    scene?: Scene;
    /** Inner pages: a shorter hero for a title and lead. */
    compact?: boolean;
}) {
    return (
        <section className={compact ? "scene-hero scene-hero-compact" : "scene-hero"}>
            <div className="scene-hero-media">
                <ScenePicture scene={scene} className="scene-hero-art" eager />
            </div>
            <div className="scene-hero-copy">
                {children}
                {actions && <div className="scene-hero-actions">{actions}</div>}
            </div>
        </section>
    );
}

/** The painted panorama that closes every page card. Must be the card's last child. */
export function ClosingScene() {
    return (
        <div aria-hidden="true" className="scene-closing">
            <ScenePicture scene="community-closing" className="scene-closing-art" />
        </div>
    );
}
