Blocking confirmation or short form. Reserve for destructive or irreversible actions.

```jsx
<Dialog open={open} title="Halt run 6.4?" onClose={close}
        actions={<><Button variant="secondary" onClick={close}>Keep running</Button><Button variant="danger" onClick={halt}>Halt</Button></>}>
  Four agents will stop. Recorded outcomes are kept.
</Dialog>
```
