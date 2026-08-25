# Type decision record

The display voice was the one contested part of this system. This file records what was tried,
what was chosen, and why — so the decision does not get relitigated from memory.

Everything else — color, spacing, elevation, motion, icons, components, UI kits — was settled
in one pass and is not versioned.

## Accepted: v1-sans — Elms Sans ExtraBold

```
--font-display: "Elms Sans", "Figtree", "Avenir Next", "Century Gothic", system-ui, sans-serif;
--weight-display: 800;
--tracking-display: -0.014em;
```

Live in `tokens/fonts.css` and `tokens/typography.css` — those files are the single source of
truth; this record is prose, not a copy.

- **Elms Sans** (Google Fonts, SIL OFL) over Bricolage Grotesque. The grotesque was too
  exaggerated. Elms Sans is a utilitarian geometric with circular bowls and open apertures —
  warmth inside a neutral skeleton, which suits an audience split between solo developers and
  enterprise platform teams.
- **Weight 800** over 600 and 700, chosen by direct comparison at identical size and tracking
  (`guidelines/type-display-weight.card.html`, kept as the record). Consequence: at 800 the
  round counters are tight, so the face needs size and line height — it can never carry a
  dense label. That constraint is in the readme's Don't list.
- **Tracking -0.014em.** A round geometric needs less negative tracking than a grotesque.
- **Figtree** is the declared fallback — same round-geometric skeleton, so a failed font load
  degrades in shape rather than snapping to a grotesque.

## Rejected: v2-serif

A serif register was explored and declined. Both candidates are recorded because "try a serif"
is a question that comes back.

- **IBM Plex Serif Bold 700.** Structurally the tidy answer — the system already runs Plex Sans
  and Plex Mono, so the serif would have been a sibling voice rather than a fourth personality.
  Rejected as too narrow and too rigid at display size; the squared serifs read stiff rather
  than subtle.
- **Literata Bold 700.** Screen-first, low contrast, wide open counters, softened bracket
  terminals — the closest serif match to the accepted sans's skeleton. Also rejected.
- Considered and not built: Source Serif 4 (most neutral), Newsreader (editorial, higher
  contrast), Petrona (warmest, lowest contrast).

**Conclusion: the display voice is a sans.** The geometric roundness is doing identity work
that no serif in this register replaced. Revisit only with a specific reason, not as an
exploration.
