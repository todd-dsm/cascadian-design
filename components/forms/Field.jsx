import React from 'react';

export function Field({ label, htmlFor, hint, error, children, className = '', ...rest }) {
  return (
    <div className={['field', className].filter(Boolean).join(' ')} {...rest}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {error ? <span className="field-error">{error}</span> : hint ? <span className="field-hint">{hint}</span> : null}
    </div>
  );
}
