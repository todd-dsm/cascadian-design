# Cascadian design system

Cascadian is a standards-based framework for coordinating AI agent teams, shipped as a plugin for **Claude Code**. It maps agent work onto **ISO/IEC/IEEE 12207:2026 — Systems and software engineering — Software life cycle processes** (https://www.iso.org/standard/90219.html), so every handoff between agents has a named owner, a defined entry condition, and a recorded outcome.

The name comes from **"coherence cascade"**: the moment a long series of small, aligned, high-integrity decisions compounds into a breakthrough. That idea is the design system's central motif — offset steps that resolve into alignment.

Audience is split and the system has to serve both without changing clothes: **solo developers** who live in a terminal, and **enterprise platform teams** who need a conformance story. The resolution is that everything is legible and precise, and the personality lives in the display type and the one brand motif rather than in decoration.

## Sources

No codebase, Figma file, logo, or brand assets were provided. This system was authored from the written brief in the kickoff form:

- Product definition and the ISO 12207:2026 reference (user-supplied, above).
- Stated constraints: must read well in **both dark and light**; preference for **light blue and gray**; **all colors must be consistent with color-wheel rules and complement one another**; personality **playful and characterful, bold color, wordmark with personality**.
- Surfaces requested: terminal/CLI output, docs site, marketing landing page, web dashboard, GitHub README, slide deck, social/OG images.

**A note on the attached design system.** Broadsheet was attached to this project during kickoff. Broadsheet is a newsprint serif system with a single paper-white ground and no dark mode, which is incompatible with the stated dual-mode requirement and the "playful/bold color" direction. Cascadian therefore has its own visual identity; only Broadsheet's *engineering* conventions were carried over — OKLCH tonal ramps on a shared perceptual spine, base tokens plus semantic aliases, and a single-stylesheet entry point.

---

## Index

| File | What it is |
| --- | --- |
| `styles.css` | The only stylesheet. Link this one file; it imports everything else. |
| `overview.html` | The whole system on one page, light and dark. Start here. |
| `readme.md` | This guide. |
| `SKILL.md` | Agent Skills front matter, so this folder works as a Claude Code skill. |
| `thumbnail.html` | Project cover. |
| `tokens/` | `fonts`, `colors`, `typography`, `spacing`, `elevation`, `motion`, `icons`. |
| `css/base.css` | Resets, document defaults, type voices, the cascade rule. |
| `css/components.css` | The component layer — the classes the JSX wraps. |
| `assets/logo/` | `mark.svg` (currentColor), `mark-accent.svg` (for `<img>`), `mark-tile-solid.svg` (app icon / OG tile). |
| `assets/patterns/` | `cascade-rule.svg`. |
| `guidelines/*.card.html` | 18 foundation specimen cards — color, type, spacing, brand, motion. |
| `versions/README.md` | The type decision record: what was tried, what was chosen, why. |
| `components/` | React primitives, grouped by concern. |
| `ui_kits/cli/` | Interactive terminal session. |
| `ui_kits/dashboard/` | Three-column run dashboard. |
| `ui_kits/landing/` | Marketing landing page. |

### Components

| Group | Components |
| --- | --- |
| `components/core/` | Button, IconButton, Badge, Tag, Card, Kbd |
| `components/forms/` | Field, Input, Textarea, Select, Checkbox, Radio, Switch |
| `components/feedback/` | StatusDot, Callout, Dialog, Tooltip, ProgressBar |
| `components/navigation/` | Nav, Tabs, Table |
| `components/brand/` | Logo, CascadeRule, Terminal, Cascade, CascadeStep, ThemeToggle |

**Intentional additions.** No source defined a component inventory, so this is an authored standard set. Four entries are product-specific rather than generic, and are deliberate: **Terminal** (a CLI plugin's primary surface deserves a real component, not a styled `<pre>`), **Cascade / CascadeStep** (the brand motif expressed as layout), **StatusDot** (agent run state appears on every surface), and **Logo**.

---

## Visual foundations

**Color.** One primary — blue at hue 240 — plus an analogous teal at 200 and a single complement, amber at 60, reserved for signals. Every chromatic ramp is generated in OKLCH from the *same* lightness and chroma values and differs only in hue angle, which is what satisfies the "must complement one another" requirement structurally rather than by taste: step 500 of blue, teal and amber are the identical perceptual weight. Neutrals are cool gray at hue 250 — the same hue family as the primary, chroma held at or below 0.014 — so grays and blues never look like they came from different systems. Semantic status colors (green 145, red 25) sit on the same spine.

Components reference **only** the semantic aliases (`--surface-raised`, `--text-secondary`, `--accent`, `--border-subtle`, …), never the ramps directly. That is what makes dark mode a single token remap rather than a second stylesheet.

**Dark and light.** Both are first-class; neither is a filter over the other. Light mode grounds on `--gray-50` with white raised surfaces; dark mode grounds on `--gray-1000` with `--gray-950` raised surfaces. In dark mode the accent shifts *up* the ramp (blue-400 rather than blue-500) so it holds contrast against a dark ground. Set `data-theme="dark"` on any ancestor — nesting works, which is how the specimen cards show both modes side by side.

**Type.** Three voices, each with one job.
- **Elms Sans ExtraBold** (`--font-display`, weight 800, tracking -0.014em) — the personality. Wordmark, hero headlines, big figures. A utilitarian geometric sans: circular bowls, open apertures, low stroke contrast — warmth inside a neutral skeleton, which is exactly the brief for an audience split between solo developers and enterprise platform teams. **Never below 20px.** At 800 the round counters are tight, so display type needs room — large sizes and generous line height, never a dense label. Google Fonts, SIL OFL. Figtree is the declared fallback because it shares the same round-geometric skeleton, so a failed load degrades in shape rather than snapping to a grotesque. A serif register was explored and declined — see `versions/README.md`.
- **IBM Plex Sans** (`--font-sans`) — all interface and body copy. 15px anchor, 1.55 line height, 1.25 scale.
- **IBM Plex Mono** (`--font-mono`) — terminal output, clause numbers, table heads, and every uppercase label in the system. Mono is a primary voice here, not an accent: this is a CLI product.

The mono uppercase label (`.label`, 11px, 0.13em tracking) is the system's connective tissue. It appears as section kickers, table heads, metadata, and process ids, and it is what makes an unfamiliar screen read as Cascadian.

**Spacing and layout.** 4px base grid. Reading measure caps at 68ch, page width at 1200px. `--step` (20px) is one *cascade indent* — the horizontal offset each level of a process chain shifts by. Layouts are left-aligned and asymmetric; structure comes from grid and whitespace, not from boxes.

**Backgrounds.** Flat surfaces only. No gradients, no photography, no illustration, no texture. The only "image" in the system is the terminal block, and it earns its place by being real output. If a surface feels empty, the fix is type scale and whitespace, not a background treatment.

**Borders, radii, cards.** Hairline 1px borders in `--border-subtle`. Radii are small and rational: 3px on badges, 6px on controls and inputs, 10px on cards, 16px on dialogs, pill on tags and switches. A card is a raised surface + hairline + `--shadow-xs` — no colored left border, no accent stripe. Cards are for genuinely discrete items (a run, a process, a doc entry), never for page layout.

**Elevation.** Four steps, all cool-tinted (`oklch(0.225 0.011 250 / …)`) so shadows belong to the same hue family as everything else. Light mode leans on shadow; dark mode drops shadow almost entirely and uses border contrast instead.

**Transparency and blur.** Exactly two uses: the sticky nav (78% surface + 12px blur) and the dialog scrim (50% `--gray-950` + 3px blur). Nowhere else.

**Motion.** Staggered arrival, never bounce. Durations 90/140/220/360ms; `--stagger` is 45ms between successive items. Easing is `--ease-out` for entrances, `--ease-settle` for anything that lands in place. The signature animation is the cascade: each step slides in from the left one stagger beat after the one above it, so the chain visibly compounds. Only one thing in the system loops — the running status dot's 1.4s opacity pulse. Everything respects `prefers-reduced-motion`.

**Hover and press.** Hover moves one step along the ramp (`--accent` → `--accent-hover`) or tints a surface to `--surface-sunken`; press moves one step further and nudges the element 1px down. No scale transforms, no lifting on press. Clickable cards get an accent border and a 1px *upward* lift on hover — the one exception. Focus is always `2px solid var(--focus-ring)` at 2px offset; the browser default ring never ships. Disabled drops to 42% opacity.

---

## Content fundamentals

**Voice: a precise colleague, not a vendor.** The product's whole claim is that it replaces vibes with recorded outcomes, so the copy has to hold the same standard. State the mechanism, name the clause, give the number.

- **Person.** Second person for instructions ("Pass `--strict` to gate merges"). Never first-person plural — "we built", "our platform" — and never first-person singular for the product.
- **Casing.** Sentence case for headings, labels, and buttons. The only uppercase is the mono label style, where the tracking does the work. Clause numbers are always written in full: `6.4.2`, never "6.4.2" abbreviated to "the design step".
- **Tense and mood.** Present tense, active voice, indicative. Buttons are verbs: *Run process*, *Halt run*, *Report*. Avoid imperatives aimed at the reader's ambition ("Ship faster", "Unlock your team").
- **Numbers.** Always give the real one. "4 processes · 4 outcomes recorded · 1 awaiting signature" — not "several processes completed successfully".
- **Emoji: never.** Not in UI, not in docs, not in the README, not in commit messages. Status is a colored dot and a mono word.
- **Terminal copy** never fakes output the CLI wouldn't print. Glyph vocabulary is fixed: `❯` input, `✓` recorded outcome, `▸` in progress, `·` queued, `!` warning, `──` section rule.

**Examples, in voice:**

> Agent teams that follow a real standard.
> Every handoff has a named owner, a defined entry condition, and a recorded outcome.
> 6.4.2 is not countersigned. The reviewer role has not signed the design verification outcome. Downstream processes will run but the run cannot be reported as conformant.
> Two lines and a repo.

**Not in voice:**

> 🚀 Supercharge your AI workflow!
> We've reimagined how agents collaborate.
> It's not orchestration. It's coherence.
> Unlock the full potential of your engineering team.

---

## Iconography

**Phosphor Icons**, loaded as a webfont from CDN in `tokens/icons.css`.

- **Regular** weight for all interface icons, at `1em` and inheriting `currentColor`. Sizes: 14 / 16 / 20px.
- **Duotone** weight for feature marks only — the landing page's three-up row — at 28px in `--accent`. Never duotone below 20px.
- **Fill** is loaded but reserved; use only where a filled glyph reads as a state (a signed seal, a solid dot).
- Icons never appear without an accessible name: text beside them, or `aria-label` on an `IconButton`.
- **No emoji, ever.** No hand-drawn SVG icons. The only bespoke vector in the system is the brand mark.

**Flagged substitution.** No icon set was provided with the brief. Phosphor was chosen because its regular weight matches the system's hairline border feel and its duotone weight maps cleanly onto a two-step accent. If Cascadian has or acquires its own glyph set, replace the two `@import` lines in `tokens/icons.css` and the class names carry over.

---

## Logo

No logo was provided, so one was authored from the name's meaning rather than drawn as an illustration: **four stepped bars, three offset and one aligned** — the coherence cascade, where a sequence of small aligned moves resolves into a single unified one. It is pure geometry (rounded rectangles), scales to 14px, and inherits `currentColor` so it sits on any surface in either theme.

The **wordmark is live type** — Elms Sans ExtraBold 800 at `--tracking-display` — not an outlined path. Do not letterspace it, recolour the bars individually, alter their opacity ramp, or place the mark inside a circle. Below 16px, drop the wordmark and use the mark alone.

---

## Do

- Take every color, font, size, radius and shadow from a token. Never hard-code a hex or a px the tokens already carry.
- Reference **semantic** aliases in components; reserve the numbered ramps for token files and specimen cards.
- Ship both themes on every surface. Add `ThemeToggle` wherever a user can see a page.
- Use the process cascade for anything sequential — it is the system's one strong visual idea, and it should be recognisable.
- Quote real terminal output. It's the most credible thing the product has.
- Let whitespace and the mono label carry structure.

## Don't

- Don't use both the teal and the amber in one component. Blue is the interactive color; teal is second-order; amber means *look here*.
- Don't set the display face below 20px, or use it for body copy and UI labels.
- Don't add gradients, background imagery, illustration, texture, or emoji.
- Don't box the page. Cards are for discrete items; layout is grid and whitespace.
- Don't put more than one primary or danger button in a view.
- Don't animate with bounce, overshoot, or scale. Staggered fades and slides only.
- Don't invent a fifth hue. If you need another color, rotate the existing spine and document it.
