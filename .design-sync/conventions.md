## Cascadian conventions

**No provider or root wrapper.** Every component is self-contained — no ThemeProvider, no context. Import and use directly. The one exception is theme itself: dark mode is `data-theme="dark"` on any ancestor element (commonly `<html>` or a page root); there is no runtime theme object to inject. `ThemeToggle` flips that attribute on a `target` CSS selector (default `'html'`).

**Styling idiom: components carry their own classes — you only add layout glue.** Every component (`Button`, `Badge`, `Card`, …) renders its own internal class names (`.btn`, `.btn-primary`, `.badge-warn`, …) from props; never pass those class names in yourself. What you *do* reach for, between and around components, is this small utility vocabulary (all real classes from `css/base.css` / `css/components.css`, reachable via `styles.css`):

| Class / token | Use |
| --- | --- |
| `.row` | flex row, gap via `--space-*` |
| `.grid` | css grid container |
| `.grow` | `flex: 1` |
| `.label` | 11px mono uppercase kicker — section headers, table heads, metadata |
| `.mono` | switch text to `--font-mono` (IBM Plex Mono) |
| `.faint` / `.muted` | secondary/tertiary text color |
| `.measure` | caps reading width at 68ch |
| `.display` / `.display-md` | Elms Sans ExtraBold display type — headlines only, never below 20px |
| `var(--space-0..32)` | 4px-grid spacing scale, e.g. `var(--space-3)` = 12px |
| `var(--accent)`, `var(--text-secondary)`, `var(--surface-raised)`, `var(--border-subtle)` | semantic color aliases — always use these, never a raw `--blue-500`-style ramp value |

Compose layout with `<div className="row" style={{gap:'var(--space-3)'}}>`, not inline flex CSS from scratch — it keeps spacing on-grid.

**Where the truth lives.** `styles.css` is the one entry point; it `@import`s every token file plus `_ds_bundle.css` (the real compiled component CSS) — read it before styling anything, the full cascade is there. Token source: `tokens/*.css` (colors, typography, spacing, elevation, motion, fonts, icons — one concern per file). Per-component usage judgment: each `components/<group>/<Name>/<Name>.prompt.md`.

**Idiomatic build snippet** (composes a real component plus the layout idiom):

```jsx
<div className="row" style={{ gap: 'var(--space-3)', alignItems: 'center' }}>
  <Button variant="primary">Run process</Button>
  <Button variant="secondary" size="sm">Cancel</Button>
  <Badge tone="accent">12207</Badge>
</div>
```

**Two brand rules worth repeating because they're easy to violate by default:** exactly one `Button variant="primary"` per view (everything else secondary/ghost/danger), and `Badge`/labels are always mono + uppercase — never sentence-case in a Badge (use `Tag` for sentence-case, removable chips instead).
