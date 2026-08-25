import React from 'react';

export function ThemeToggle({ target = 'html', className = '' }) {
  const flip = e => {
    const root = target === 'html' ? document.documentElement : document.querySelector(target);
    root.dataset.theme = e.target.checked ? 'dark' : 'light';
  };
  return (
    <label className={['switch', className].filter(Boolean).join(' ')}>
      <input type="checkbox" onChange={flip} />
      <span className="label">dark</span>
    </label>
  );
}
