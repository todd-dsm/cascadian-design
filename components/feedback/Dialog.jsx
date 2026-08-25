import React from 'react';

import { Button } from '../core/Button.jsx';

export function Dialog({ open = true, title, onClose, actions, children }) {
  if (!open) return null;
  return (
    <div className="scrim" role="presentation" onClick={onClose}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}>
        {title && <div className="dialog-title">{title}</div>}
        <div className="dialog-body">{children}</div>
        <div className="dialog-actions">
          {actions || <Button variant="secondary" onClick={onClose}>Close</Button>}
        </div>
      </div>
    </div>
  );
}
