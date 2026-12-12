/**
 * The light/dark switch animation: the new theme spreads out from the switch
 * over the real page, with a soft edge, so the colours change as the edge
 * passes. Nothing covers the page.
 *
 * It uses the browser's View Transitions API: the browser snapshots the page
 * in the old theme, the theme changes, and globals.css reveals the new page
 * through a growing radial mask (see "Theme switch" there). The browser does
 * the work on the compositor, so it stays smooth.
 *
 * Browsers without View Transitions cross-fade every colour in place instead.
 * People who ask for reduced motion get an instant switch.
 */

const FALLBACK_MS = 600;

export function playThemeTransition(origin: { x: number; y: number }, swap: () => void) {
    const root = document.documentElement;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        swap();
        return;
    }

    if (!("startViewTransition" in document)) {
        root.classList.add("theme-fading");
        swap();
        window.setTimeout(() => root.classList.remove("theme-fading"), FALLBACK_MS);
        return;
    }

    // Where the reveal starts, and how far it must grow to reach the farthest corner.
    const reach = Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y));
    root.style.setProperty("--theme-x", `${origin.x}px`);
    root.style.setProperty("--theme-y", `${origin.y}px`);
    root.style.setProperty("--theme-reach", `${Math.ceil(reach) + 160}px`);
    root.classList.add("theme-switching");

    const transition = document.startViewTransition(swap);
    transition.finished.finally(() => root.classList.remove("theme-switching"));
}
