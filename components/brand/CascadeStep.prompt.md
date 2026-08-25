Renders a process chain as compounding indents — the brand's central visual idea.

```jsx
<Cascade>
  <CascadeStep depth={0} id="6.4.1" name="Requirements verification" state="done" meta={<StatusDot state="ok">recorded</StatusDot>} />
  <CascadeStep depth={1} id="6.4.2" name="Design verification" state="active" meta={<StatusDot state="running">running</StatusDot>} />
  <CascadeStep depth={2} id="6.4.3" name="Implementation verification" />
</Cascade>
```

Keep depth under 5 — past that the indent eats the row. Exactly one step should be `active`.
