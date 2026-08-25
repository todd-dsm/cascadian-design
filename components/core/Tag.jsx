import React from 'react';

export function Tag({ accent = false, onRemove, children, className = '', ...rest }) {
  return (
    <span className={['tag', accent ? 'tag-accent' : '', className].filter(Boolean).join(' ')} {...rest}>
      {children}
      {onRemove && <button className="btn btn-ghost btn-sm btn-icon" aria-label="Remove" onClick={onRemove} style={{ width: 18, height: 18 }}>×</button>}
    </span>
  );
}
