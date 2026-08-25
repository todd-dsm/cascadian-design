import React from 'react';

const TONE = { dim: 'term-dim', ok: 'term-ok', warn: 'term-warn', error: 'term-err', accent: 'term-accent', cmd: 'term-cmd' };

export function Terminal({ title, lines = [], caret = true, className = '', ...rest }) {
  return (
    <div className={className} {...rest}>
      {title && (
        <div className="term-bar">
          <span className="term-title">{title}</span>
        </div>
      )}
      <div className="term">
        {lines.map((l, i) => {
          if (typeof l === 'string') return <span className="term-line" key={i}>{l}</span>;
          return (
            <span className="term-line" key={i}>
              {l.prompt && <span className="term-prompt">{l.prompt} </span>}
              <span className={TONE[l.tone] || ''}>{l.text}</span>
              {l.note && <span className="term-dim">{'  ' + l.note}</span>}
            </span>
          );
        })}
        {caret && <span className="term-line"><span className="term-prompt">❯ </span><span className="term-caret" /></span>}
      </div>
    </div>
  );
}
