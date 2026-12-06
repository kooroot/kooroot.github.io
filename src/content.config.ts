import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { CATEGORY_NAMES } from "./lib/categories";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Read only by /devrel, and only in its Korean view. Optional on purpose:
    // a missing translation falls back to `description` rather than blanking
    // the card, so adding a project never obliges anyone to write Korean for
    // it. Titles have no counterpart here — the ones this page surfaces are
    // product names, and renaming a product per locale would break the search
    // a reader does after reading about it.
    description_ko: z.string().optional(),
    image: z.string(),
    // Derived from lib/categories.ts so a category cannot be valid content
    // without also having the class strings the pages look up by name.
    category: z.enum(CATEGORY_NAMES),
    show_tile: z.boolean().default(true),
    tech_stack: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    dune: z.string().url().optional(),
    // Public live URL (a product or docs site). Omitted when there isn't one.
    live: z.string().url().optional(),
    // Recruiter tracks. Empty means the project is not in a track filter;
    // it still appears under More / All. Do not invent a track for a project
    // the content plan did not name.
    track: z.array(z.enum(["ai", "appsec", "web3", "backend"])).default([]),
    featured: z.boolean().default(false),
    // Meaningful only when featured is true. Home uses 1–4; /projects featured
    // row uses 1–6. Zero means "not ordered".
    featuredOrder: z.number().int().min(0).default(0),
    // public: source may be linked. named-private: the work may be named, but
    // there is no public repository URL and no GitHub button.
    visibility: z.enum(["public", "named-private"]).default("public"),
    // Detail pages for flagship work use the Problem / Role / Results / Links
    // case-study layout rather than the default project layout.
    caseStudy: z.boolean().default(false),
    // The repository exists but is not publicly readable — a company org repo,
    // or one holding credentials or unreleased work. Prefer `visibility:
    // named-private`. Kept so existing frontmatter keeps building; renderers
    // treat either signal as named-private.
    //
    // This field exists because the alternative was worse. Nine entries carried
    // a `github:` URL that returned 404 to anyone not signed in; the author,
    // being authenticated, saw all nine resolve. On a site whose whole claim is
    // that its claims survive a click, a dead link does more damage than no
    // link — it reads as a fabricated citation. Saying the source is not public
    // states the actual situation and stops inviting the click.
    repo_private: z.boolean().default(false),
    date: z.coerce.date(),
  }).superRefine((value, ctx) => {
    if (value.visibility === "named-private" && value.github) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "named-private projects must not set a github URL",
        path: ["github"],
      });
    }
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // How much of `date` is actually known. Several entries were reconstructed
    // from the author's own prior listing, which recorded only year and month —
    // the day in those files is a placeholder `01`. Rendering that as "Jun 1,
    // 2025" and stamping it into a machine-readable datetime invents a precision
    // the source disclaims, so those entries declare "month" and the renderers
    // drop the day. Default "day" keeps every confirmed date rendering as-is.
    date_precision: z.enum(["day", "month"]).default("day"),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    related_project: z.string().optional(),
    // Pieces published elsewhere (a company publication, X, a guest post).
    // When set, the entry links out and no local detail page is generated.
    external_url: z.string().url().optional(),
    // Where it was published, e.g. "Tokamak Network". Rendered as a badge.
    publication: z.string().optional(),
    read_time: z.string().optional(),
    lang: z.enum(["en", "ko"]).default("en"),
    // Shared key joining the EN and KO versions of one piece into a single
    // card. Both entries carry the same value.
    pair: z.string().optional(),
  }),
});

export const collections = { projects, writing };
