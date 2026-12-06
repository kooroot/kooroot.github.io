# DESIGN.md — kooroot.dev

Personal site of Minjae (MJ) Koo. This file records the design already in the
codebase so new surfaces reuse it. It does not invent a new brand.

Filled in the Google Stitch DESIGN.md spirit: tokens, typography, components,
and do-nots, taken from `tailwind.config.mjs`, `src/styles/global.css`,
`src/lib/categories.ts`, and `PRODUCT.md`. Usability rules follow the
[Vercel Web Interface Guidelines](https://vercel.com/design/guidelines).

Apply this document first. Impeccable is a finishing pass, not a source of new
tokens.

## Personality

Precise, plainspoken, load-bearing. The voice of good engineering documentation,
not of a marketing page. Numbers appear because they are measurements. Where a
caveat exists it is printed next to the claim.

Anti-references (from PRODUCT.md, still in force):

- Do not fork the design system for one page.
- No SaaS landing-page grammar (metric triptychs as decoration, gradient
  headlines, tracked uppercase eyebrows on every section).
- No unearned superlatives.

## Tokens

All values below already exist. Do not add a new hex or a new font.

### Colour

| Token | Hex | Role |
|---|---|---|
| `primary` | `#0a0a0a` | Page background |
| `secondary` | `#111111` | Raised bands, banners |
| `card` | `#161616` | Cards, chips, buttons with a border |
| `accent` | `#3b82f6` | Accent text and borders on dark surfaces |
| `accent-strong` | `#2563eb` | Solid filled buttons (white label) |
| `text-primary` | `#f5f5f5` | Headings and body emphasis |
| `text-secondary` | `#a3a3a3` | Body copy |
| `text-muted` | `#808080` | Short labels and metadata only, never body |
| `border` | `#262626` | Dividers and card edges |

Contrast (already measured, WCAG AA on all three surfaces):

| Token | on primary | on secondary | on card |
|---|---|---|---|
| `text-primary` | 18.16 | 17.32 | 16.60 |
| `text-secondary` | 7.85 | 7.49 | 7.17 |
| `text-muted` | 5.01 | 4.78 | 4.58 |
| `accent` | 5.38 | 5.13 | 4.92 |

Rules that have already bitten this codebase:

- Do not put `text-accent` on `bg-accent/10`. The tint drops accent-on-card to
  4.40:1. Accent labels get a border, not a fill.
- Do not wrap copy in `opacity-*`. Opacity composites the text and its
  background; `text-muted` inside `opacity-80` measures 3.51:1.
- White on plain `accent` is 3.68:1. Filled buttons use `accent-strong`
  (white on it: 5.17:1).

### Category hues

The five project-category colours live in `src/lib/categories.ts`. A category
cannot exist in the schema without its class strings. A `-500/10` tint under
same-hue text is allowed only on these badges; the lowest pair is still above
6:1. Recruiter tracks (AI, AppSec, Web3, Backend) are filters, not a second
colour system — they use accent/border chips, not new hues.

### Typography

- Sans: Inter, then system-ui, then sans-serif.
- Mono: JetBrains Mono, then monospace. Mono is for metadata (location,
  short labels), not body.
- Body is `text-secondary`, 16px-equivalent at `leading-relaxed`.
- Headings are `text-primary`, tight and bold. Page titles 4xl/5xl, section
  titles 2xl, card titles lg.
- `text-balance` on short hero and page-lead sentences so the last line does
  not orphan a word.

### Spacing and shape

- Content width: `max-w-6xl` for grids, `max-w-4xl` / `max-w-3xl` for reading.
- Horizontal padding: `px-6`.
- Section padding: `py-20` (page leads `py-20 md:py-28`).
- Cards: `rounded-2xl`, `border-border`, `bg-card`.
- Buttons and small chips: `rounded-lg` / `rounded-md`.
- Primary button: `bg-accent-strong text-white`. Secondary: `bg-card border
  border-border text-text-primary`, hover `border-accent/50`.

### Motion

- Scroll reveals exist but must enhance an already-visible default. They are
  scoped to the `.js` class set in `Head.astro` and disabled under
  `prefers-reduced-motion`.
- Card hover may lift slightly (`hover:-translate-y-1`). Do not gate content
  behind animation or behind a hover overlay that hides the image label.

## Layout

- Header is fixed, logo is the handle `kooroot`, nav is Home / Projects /
  About / Writing / Resume.
- Footer is email, Brisbane, QLD, and the social set. No telephone number.
- Home, in order: name and two-line position, stats (derived counts), featured
  four, about teaser with Resume and Email.
- Projects default view: featured six, track filter, then More. Do not use the
  old category section headings as the primary IA.
- Flagship case studies (ARTEX, Holdco, Mapae): Problem, Role, Results, Links.

## Usability (Vercel Web Interface Guidelines)

- One primary action per cluster. The home hero's primary action is the
  resume; "View work" is secondary.
- Focus is visible: `focus-visible:outline focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-accent` on controls
  that do not already have a clear focus treatment.
- Filter chips are links or toggle buttons with an accessible name, a pressed
  or current state, and a keyboard path. The default Projects list must be
  readable without JavaScript; the track query is a progressive enhancement.
- Empty or pending states (for example a resume PDF that is not published yet)
  say what is missing and offer a next step (email), never a dead button.
- Links to public repositories and live sites open in a new tab with
  `rel="noopener noreferrer"`. Named-private work is a non-link label:
  "Named publicly, source not public."
- Images have useful `alt` text. Decorative motion and separators are
  `aria-hidden`.
- Pages have a unique title, a description, and a canonical URL.

## Do not

- Copy another brand's tokens or typography.
- Add Terraform, Kubernetes, Helm, OSCP, CVE IDs, private repository URLs,
  telephone numbers, visa or salary copy, or PKSecurity client details.
- Claim counts that are not in the master career record or a live public badge.
