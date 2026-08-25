import React from 'react';

export function Table({ columns = [], rows = [], className = '', ...rest }) {
  return (
    <table className={['table', className].filter(Boolean).join(' ')} {...rest}>
      <thead>
        <tr>{columns.map(c => <th key={c.key} className={c.numeric ? 'table-num' : undefined}>{c.label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.id ?? i}>{columns.map(c => <td key={c.key} className={c.numeric ? 'table-num' : undefined}>{r[c.key]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
