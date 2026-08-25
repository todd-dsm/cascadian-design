import { Checkbox } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
    <Checkbox label="Record outcome" defaultChecked />
    <Checkbox label="Notify reviewer" />
  </div>
);
