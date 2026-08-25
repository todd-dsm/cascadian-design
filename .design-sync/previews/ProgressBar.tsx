import { ProgressBar } from 'cascadian-design';

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', width: 260 }}>
    <ProgressBar value={62} />
    <ProgressBar />
  </div>
);
