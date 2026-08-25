# Run dashboard kit

The web surface: what a run looks like when you're watching it rather than typing at it.

- `index.html` — three-column app shell with a working tab switcher, sidebar selection, halt-run dialog and theme toggle.
- Composes Nav, Tabs, Table, Card, Badge, StatusDot, Callout, ProgressBar, Cascade/CascadeStep, Terminal, Dialog, ThemeToggle.

## Rules this surface establishes

- Three columns: 236px navigation / fluid content / 300px context rail on a sunken surface.
- Big figures are Elms Sans ExtraBold 800; their units drop to `--text-lg` inline.
- The context rail carries live state (agents, streaming output, filters). Primary content never scrolls horizontally.
- Exactly one primary or danger button in the page header. Row-level actions are ghost icon buttons.
- The process cascade is the hero of the timeline view — it is not a generic list.
