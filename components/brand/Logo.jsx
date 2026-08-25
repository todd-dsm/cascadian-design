import React from 'react';

export function Logo({ size = 22, wordmark = true, href = '#', className = '', ...rest }) {
  const Tag = href ? 'a' : 'span';
  return (
    <Tag className={['brand', className].filter(Boolean).join(' ')} href={href || undefined} {...rest}>
      <span className="brand-mark" style={{ width: size, height: size }}>
        <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" role="img" aria-label="Cascadian">
          <rect x="3" y="3" width="7" height="3" rx="1.5" opacity="0.45" />
          <rect x="7" y="8" width="7" height="3" rx="1.5" opacity="0.65" />
          <rect x="11" y="13" width="7" height="3" rx="1.5" opacity="0.85" />
          <rect x="3" y="18" width="18" height="3" rx="1.5" />
        </svg>
      </span>
      {wordmark && <span className="brand-name">Cascadian</span>}
    </Tag>
  );
}
