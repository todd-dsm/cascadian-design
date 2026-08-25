import React from 'react';

const TONE = { neutral: '', accent: 'badge-accent', ok: 'badge-ok', warn: 'badge-warn', error: 'badge-error', outline: 'badge-outline' };

export function Badge({ tone = 'neutral', children, className = '', ...rest }) {
  return <span className={['badge', TONE[tone], className].filter(Boolean).join(' ')} {...rest}>{children}</span>;
}
