Wraps every control with its label and one line of hint or error text.

```jsx
<Field label="Process identifier" htmlFor="pid" hint="ISO/IEC/IEEE 12207:2026 clause numbering.">
  <Input id="pid" mono defaultValue="6.4.2" />
</Field>
```

`error` takes precedence over `hint`. Pair it with `invalid` on the control.
