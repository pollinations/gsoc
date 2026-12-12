"use client";

import { MoonIcon, SunIcon, Switch, useColorMode } from "@pollinations/ui";
import { useRef } from "react";
import { playThemeTransition, prepare } from "./themeTransition";

/**
 * The package's light/dark switch, with the WebGL "pollen wipe" from
 * themeTransition.ts. The theme itself still changes through the package's
 * useColorMode (same storage key as pollinations.ai).
 */
export function ThemeToggle() {
    const { isDark, toggle } = useColorMode();
    const box = useRef<HTMLSpanElement>(null);

    const onChange = () => {
        const rect = box.current?.getBoundingClientRect();
        const origin = rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : { x: window.innerWidth, y: 0 };
        playThemeTransition(origin, !isDark, toggle);
    };

    return (
        // Compiling the shader when the pointer or focus arrives keeps the click itself instant.
        <span ref={box} className="inline-flex" onPointerEnter={() => prepare()} onFocus={() => prepare()}>
            <Switch
                checked={isDark}
                onChange={onChange}
                ariaLabel="Toggle dark mode"
                size="sm"
                icons={{ off: <SunIcon />, on: <MoonIcon /> }}
            />
        </span>
    );
}
