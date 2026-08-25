Container for one discrete item — a run, a process, a doc entry. Never for page layout.

```jsx
<Card title="6.4.2 Design verification" meta={<Badge tone="warn">review</Badge>}
      footer={<><Badge>agent-02</Badge><span className="faint">4.1s</span></>}>
  Two findings recorded against the architecture description.
</Card>
```

Pass `href` for a clickable card — it adds the accent border and 1px lift on hover. Default elevation is `xs`; go higher only for genuinely floating surfaces.
