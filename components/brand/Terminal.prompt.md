Shows real CLI output. Use it on the landing page, in docs, and anywhere a run is quoted.

```jsx
<Terminal title="cascadian · verification" lines={[
  { prompt: '❯', text: 'cascadian run 6.4 --agents 4', tone: 'cmd' },
  { prompt: '✓', text: '6.4.1  requirements verification', tone: 'ok', note: 'agent-01   1.8s' },
  { prompt: '▸', text: '6.4.3  implementation verification', note: 'agent-03   running' },
]} />
```

Never fake output that the CLI wouldn't print. Keep transcripts under ~10 lines.
