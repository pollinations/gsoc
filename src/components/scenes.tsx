import type { ReactNode } from "react";

/**
 * Painted scenes from pollinations.ai (public/art/, copied unchanged from
 * pollinations/pollinations, MIT). Each scene has a day picture for the light
 * theme and a night picture for the dark one; CSS in globals.css shows the
 * one that matches the theme, so the header toggle switches them instantly.
 * The pictures are decoration only (alt="").
 */
type Scene = "home-hero" | "community-closing";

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
 * The home page hero, as on pollinations.ai: from `sm` up the scene sits
 * behind the copy on the right; on phones it is a banner above the copy.
 * It bleeds to the edges of the page card, so it must be the card's first child.
 * `actions` (buttons, the GSoC tile) fill the space under the picture on wide screens.
 */
export function HeroScene({ children, actions }: { children: ReactNode; actions?: ReactNode }) {
    return (
        <section className="scene-hero">
            <ScenePicture scene="home-hero" className="scene-hero-art" eager />
            <div className="scene-hero-copy">{children}</div>
            {/* On wide screens the actions sit under the picture, on the right; elsewhere, under the copy. */}
            {actions && <div className="scene-hero-actions">{actions}</div>}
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
