/**
 * The light/dark switch animation: the new theme spreads out from the switch
 * over the real page, with a soft edge, so the colours change as the edge
 * passes. Nothing covers the page.
 *
 * It uses the browser's View Transitions API: the browser snapshots the page
 * in the old theme, the theme changes, and the new page is revealed through
 * a soft radial mask that grows from the switch (the mask image is in
 * globals.css under "Theme switch"; its size is animated here).
 *
 * Browsers without View Transitions cross-fade every colour in place instead.
 * People who ask for reduced motion get an instant switch.
 */

const FALLBACK_MS = 600;
const DURATION_MS = 1100;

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

    // The mask is a soft radial gradient (opaque to 75% of its radius) that
    // grows around the switch. Its size and position are animated, which every
    // browser with View Transitions interpolates smoothly.
    const reach = Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y));
    const radius = Math.ceil(reach / 0.75) + 40;
    root.classList.add("theme-switching");

    const transition = document.startViewTransition(swap);
    transition.ready
        .then(() => {
            const from = { size: "0px 0px", position: `${origin.x}px ${origin.y}px` };
            const to = { size: `${radius * 2}px ${radius * 2}px`, position: `${origin.x - radius}px ${origin.y - radius}px` };
            root.animate(
                [
                    { maskSize: from.size, maskPosition: from.position, webkitMaskSize: from.size, webkitMaskPosition: from.position },
                    { maskSize: to.size, maskPosition: to.position, webkitMaskSize: to.size, webkitMaskPosition: to.position },
                ],
                { duration: DURATION_MS, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
            );
        })
        .catch(() => undefined);
    transition.finished.finally(() => root.classList.remove("theme-switching"));
}
