import type { NextConfig } from "next";

/** A static site, like gsoc.elixpo.com: `next build` writes every page to out/. */
const nextConfig: NextConfig = {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
};

export default nextConfig;
