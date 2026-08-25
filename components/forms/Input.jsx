import React from 'react';

export function Input({ mono = false, invalid = false, className = '', ...rest }) {
  return <input className={['input', mono ? 'mono' : '', invalid ? 'input-invalid' : '', className].filter(Boolean).join(' ')} {...rest} />;
}

export function Textarea({ mono = false, invalid = false, className = '', ...rest }) {
  return <textarea className={['textarea', mono ? 'mono' : '', invalid ? 'input-invalid' : '', className].filter(Boolean).join(' ')} {...rest} />;
}
