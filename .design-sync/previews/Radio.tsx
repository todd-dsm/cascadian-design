import { Radio } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
    <Radio name="mode" label="Strict" defaultChecked />
    <Radio name="mode" label="Advisory" />
  </div>
);
