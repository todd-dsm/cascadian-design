import React from 'react';

export function Tabs({ tabs = [], value, onChange, className = '', ...rest }) {
  return (
    <div className={['tabs', className].filter(Boolean).join(' ')} role="tablist" {...rest}>
      {tabs.map(t => {
        const id = typeof t === 'string' ? t : t.value;
        const label = typeof t === 'string' ? t : t.label;
        return (
          <button key={id} className="tab" role="tab" aria-selected={id === value} onClick={() => onChange && onChange(id)}>{label}</button>
        );
      })}
    </div>
  );
}
