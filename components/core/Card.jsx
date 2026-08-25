import React from 'react';

export function Card({ title, meta, footer, elevation = 'xs', href, children, className = '', ...rest }) {
  const cls = ['card', elevation !== 'xs' ? 'elev-' + elevation : '', href ? 'card-link' : '', className].filter(Boolean).join(' ');
  const Tag = href ? 'a' : 'div';
  return (
    <Tag className={cls} href={href} {...rest}>
      {(title || meta) && (
        <div className="card-hd">
          {title && <span className="card-title">{title}</span>}
          {meta}
        </div>
      )}
      <div className="card-body">{children}</div>
      {footer && <div className="card-ft">{footer}</div>}
    </Tag>
  );
}
