import React from 'react';

import { Button } from './Button.jsx';

export function IconButton({ label, children, className = '', ...rest }) {
  return (
    <Button aria-label={label} className={['btn-icon', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Button>
  );
}
