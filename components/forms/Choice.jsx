import React from 'react';

export function Checkbox({ label, className = '', ...rest }) {
  return <label className={['check', className].filter(Boolean).join(' ')}><input type="checkbox" {...rest} />{label}</label>;
}

export function Radio({ label, className = '', ...rest }) {
  return <label className={['check', className].filter(Boolean).join(' ')}><input type="radio" {...rest} />{label}</label>;
}

export function Switch({ label, className = '', ...rest }) {
  return <label className={['switch', className].filter(Boolean).join(' ')}><input type="checkbox" {...rest} />{label}</label>;
}
