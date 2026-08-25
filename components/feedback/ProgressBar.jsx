import React from 'react';

export function ProgressBar({ value, className = '', ...rest }) {
  const indeterminate = value == null;
  return (
    <div className={['progress', indeterminate ? 'progress-indet' : '', className].filter(Boolean).join(' ')}
         role="progressbar" aria-valuenow={indeterminate ? undefined : value} {...rest}>
      <span style={indeterminate ? undefined : { width: Math.max(0, Math.min(100, value)) + '%' }} />
    </div>
  );
}
