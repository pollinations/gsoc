import { IDEAS, PAGES } from "./content";

/** Pages in content/pages served at /<slug>/. home and ideas have their own routes. */
export const CONTENT_PAGE_SLUGS = Object.keys(PAGES).filter((slug) => slug !== "home" && slug !== "ideas");

/** Every public route, with the trailing slash the static export uses. */
export const ALL_ROUTES = [
    "/",
    "/ideas/",
    ...IDEAS.map((idea) => `/ideas/${idea.slug}/`),
    ...CONTENT_PAGE_SLUGS.map((slug) => `/${slug}/`),
];
