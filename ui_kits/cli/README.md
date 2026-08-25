# CLI session kit

The terminal transcript surface — Cascadian's most-seen view.

- `index.html` — a steppable fake session: init, run a process group, emit a report.
- Composes `components/brand/Terminal.jsx` and `components/feedback/StatusDot.jsx`.

## Rules this surface establishes

- The terminal is dark in **both** themes. Everything around it themes normally.
- Glyph vocabulary is fixed: `❯` input, `✓` recorded outcome, `▸` in progress, `·` queued, `!` warning, `──` section rule.
- Clause numbers are always printed in full (`6.4.2`), never abbreviated.
- Trailing metadata (agent id, duration) is right-drifted and dimmed — never coloured.
- No spinners or progress bars in the transcript; state changes by rewriting the line.
