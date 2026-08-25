import React from 'react';

export function Tooltip({ text, children, className = '' }) {
  return (
    <span className={['tip', className].filter(Boolean).join(' ')} tabIndex={0}>
      {children}
      <span className="tip-bubble" role="tooltip">{text}</span>
    </span>
  );
}
