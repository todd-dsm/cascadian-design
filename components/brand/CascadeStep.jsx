import React from 'react';

export function CascadeStep({ id, name, depth = 0, state = 'queued', meta, className = '', ...rest }) {
  const tone = state === 'done' ? 'casc-step-done' : state === 'active' ? 'casc-step-active' : '';
  return (
    <div className={['casc-step', tone, className].filter(Boolean).join(' ')} style={{ '--depth': depth }} {...rest}>
      {id && <span className="casc-id">{id}</span>}
      <span className="casc-name">{name}</span>
      {meta}
    </div>
  );
}

export function Cascade({ children, className = '', ...rest }) {
  return <div className={['cascade', className].filter(Boolean).join(' ')} {...rest}>{children}</div>;
}
