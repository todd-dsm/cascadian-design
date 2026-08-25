import { Switch } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
    <Switch label="Gate merges" defaultChecked />
    <Switch label="Auto-retry" />
  </div>
);
