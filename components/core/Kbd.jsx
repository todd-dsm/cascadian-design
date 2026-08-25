import React from 'react';

export function Kbd({ children, className = '', ...rest }) {
  return <kbd className={['kbd', className].filter(Boolean).join(' ')} {...rest}>{children}</kbd>;
}
