import React from 'react';

const TONE = { neutral: '', accent: 'callout-accent', warn: 'callout-warn', error: 'callout-error' };

export function Callout({ tone = 'neutral', title, icon, children, className = '', ...rest }) {
  return (
    <div className={['callout', TONE[tone], className].filter(Boolean).join(' ')} {...rest}>
      {icon}
      <span>
        {title && <span className="callout-title">{title}</span>}
        {children}
      </span>
    </div>
  );
}
