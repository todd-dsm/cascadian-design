Action control — use for anything that performs or navigates; exactly one `primary` per view.

```jsx
<Button variant="primary" onClick={run}>Run process</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="danger">Halt run</Button>
```

Variants: `primary` (solid accent), `secondary` (raised surface + border), `ghost` (text only, for toolbars), `danger` (outlined, red text — never a filled red button). Sizes `sm` / `md` / `lg` map to the 28/34/42px control heights. Press state is a 1px downward nudge; do not add scale transforms.
