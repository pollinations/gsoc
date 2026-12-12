"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FOOTER_GROUPS, MORE_ITEMS, NAV } from "@/data/site";

/**
 * The header navigation. Desktop: the main links and a "More" menu. Phones:
 * one "Menu" with every page in groups. Both menus are <details>, so they
 * work before JavaScript loads; once it has, they close after navigation, on
 * Escape and on a click outside. The current page is marked with aria-current.
 */
export function SiteNav() {
    const pathname = usePathname();
    const more = useRef<HTMLDetailsElement>(null);
    const menu = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        more.current?.removeAttribute("open");
        menu.current?.removeAttribute("open");
    }, [pathname]);

    useEffect(() => {
        const close = (event: KeyboardEvent) => {
            if (event.key !== "Escape") return;
            for (const details of [more.current, menu.current]) {
                if (details?.open) {
                    details.removeAttribute("open");
                    details.querySelector("summary")?.focus();
                }
            }
        };
        // A click anywhere outside an open menu closes it.
        const clickAway = (event: MouseEvent) => {
            for (const details of [more.current, menu.current]) {
                if (details?.open && !details.contains(event.target as Node)) details.removeAttribute("open");
            }
        };
        document.addEventListener("keydown", close);
        document.addEventListener("click", clickAway);
        return () => {
            document.removeEventListener("keydown", close);
            document.removeEventListener("click", clickAway);
        };
    }, []);

    const current = (href: string) =>
        pathname === href || pathname === href.replace(/\/$/, "") ? "page" : href !== "/" && pathname.startsWith(href) ? "true" : undefined;
    const moreActive = MORE_ITEMS.some((item) => current(item.href));

    return (
        <>
            <nav aria-label="Main" className="site-nav hidden lg:flex">
                {NAV.map((item) => (
                    <Link key={item.href} href={item.href} aria-current={current(item.href)} className="site-nav-link">
                        {item.label}
                    </Link>
                ))}
                <details ref={more} className="site-menu">
                    <summary className="site-nav-link" data-active={moreActive || undefined}>
                        More <span aria-hidden="true">▾</span>
                    </summary>
                    <ul className="site-menu-panel site-menu-panel-right">
                        {MORE_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} aria-current={current(item.href)}>
                                    <span className="site-menu-label">{item.label}</span>
                                    <span className="site-menu-about">{item.about}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </details>
            </nav>

            <details ref={menu} className="site-menu lg:hidden">
                <summary className="site-nav-link site-menu-button">
                    Menu <span aria-hidden="true">☰</span>
                </summary>
                <nav aria-label="Main" className="site-menu-panel site-menu-panel-right site-menu-panel-wide">
                    <Link href="/" aria-current={current("/")} className="site-menu-home">
                        Home
                    </Link>
                    {FOOTER_GROUPS.map((group) => (
                        <div key={group.label}>
                            <p className="site-menu-group">{group.label}</p>
                            <ul>
                                {group.items.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href} aria-current={current(item.href)}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </details>
        </>
    );
}
