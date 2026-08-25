Shows live state next to a process, agent or run. Prefer this over a coloured Badge for anything in motion.

```jsx
<StatusDot state="running">implementation verification</StatusDot>
<StatusDot state="ok">recorded</StatusDot>
```

Only `running` animates (a 1.4s opacity pulse). Text is lowercase mono.
