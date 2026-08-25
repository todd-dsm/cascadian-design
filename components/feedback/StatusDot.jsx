import React from 'react';

const STATE = { idle: '', ok: 'status-ok', warn: 'status-warn', error: 'status-error', running: 'status-run' };

export function StatusDot({ state = 'idle', children, className = '', ...rest }) {
  return <span className={['status', STATE[state], className].filter(Boolean).join(' ')} {...rest}>{children}</span>;
}
