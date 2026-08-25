import React from 'react';

const VARIANT = { primary: 'btn-primary', secondary: 'btn-secondary', ghost: 'btn-ghost', danger: 'btn-danger' };
const SIZE = { sm: 'btn-sm', md: '', lg: 'btn-lg' };

export function Button({ variant = 'primary', size = 'md', block = false, icon = null, children, className = '', ...rest }) {
  const cls = ['btn', VARIANT[variant], SIZE[size], block ? 'btn-block' : '', className].filter(Boolean).join(' ');
  return (
    <button className={cls} {...rest}>
      {icon}
      {children}
    </button>
  );
}
