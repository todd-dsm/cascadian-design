import React from 'react';

export function Select({ options = [], className = '', children, ...rest }) {
  return (
    <select className={['select', className].filter(Boolean).join(' ')} {...rest}>
      {children || options.map(o => {
        const value = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        return <option key={value} value={value}>{label}</option>;
      })}
    </select>
  );
}
