import React from 'react';

import { Logo } from '../brand/Logo.jsx';

export function Nav({ links = [], current, right, className = '', ...rest }) {
  return (
    <nav className={['nav', className].filter(Boolean).join(' ')} {...rest}>
      <Logo />
      <span className="grow" />
      <div className="nav-links">
        {links.map(l => (
          <a key={l.href} className="nav-link" href={l.href} aria-current={l.href === current ? 'page' : undefined}>{l.label}</a>
        ))}
      </div>
      {right}
    </nav>
  );
}
