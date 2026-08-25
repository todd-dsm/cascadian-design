import { Logo } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
    <Logo size={22} />
    <Logo size={14} wordmark={false} />
  </div>
);
