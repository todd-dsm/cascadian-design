import React from 'react';

export function CascadeRule({ className = '', ...rest }) {
  return <span className={['casc-rule', className].filter(Boolean).join(' ')} aria-hidden="true" {...rest}><i /></span>;
}
