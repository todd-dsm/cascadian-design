Tabular data. Mark measurement columns `numeric` so they right-align with tabular figures.

```jsx
<Table columns={[{key:'name',label:'Process'},{key:'dur',label:'Duration',numeric:true}]} rows={rows} />
```

First column renders in primary text weight; the rest are secondary.
