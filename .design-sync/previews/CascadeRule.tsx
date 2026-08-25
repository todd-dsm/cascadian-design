import { CascadeRule } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
    <CascadeRule style={{ color: 'var(--accent)' }} />
    <span className="label">coherence cascade</span>
  </div>
);
