import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/data/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Pollinations at Google Summer of Code 2027",
        short_name: SITE_NAME,
        description: "Pollinations' project ideas, mentors and contributor guide for Google Summer of Code 2027.",
        start_url: "/",
        display: "standalone",
        theme_color: "#e7e0d2",
        background_color: "#fef8eb",
        icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        ],
    };
}
