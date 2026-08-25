Checkbox for multi-select, Radio for 2–3 exclusive options, Switch for settings that apply instantly.

```jsx
<Checkbox label="Record outcome" defaultChecked />
<Radio name="mode" label="Strict" defaultChecked />
<Switch label="Gate merges" defaultChecked />
```

Never use a Switch inside a form that has a Save button — that's a Checkbox.
