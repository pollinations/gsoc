"use client";

import { MoonIcon, SunIcon, Switch, useColorMode } from "@pollinations/ui";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { playThemeTransition } from "./themeTransition";

/**
 * The package's light/dark switch, with the reveal from themeTransition.ts.
 * The theme itself still changes through the package's useColorMode (same
 * storage key as pollinations.ai).
 */
export function ThemeToggle() {
    const { isDark, toggle } = useColorMode();
    const box = useRef<HTMLSpanElement>(null);

    const onChange = () => {
        const rect = box.current?.getBoundingClientRect();
        const origin = rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : { x: window.innerWidth, y: 0 };
        // flushSync: the switch itself must already show the new side when the browser takes the "after" snapshot.
        playThemeTransition(origin, () => flushSync(toggle));
    };

    return (
        <span ref={box} className="inline-flex">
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
