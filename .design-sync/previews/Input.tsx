import { Input } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', width: 220 }}>
    <Input placeholder="Agent name" />
    <Input mono defaultValue="6.4.2" />
    <Input invalid defaultValue="6.9.9" />
  </div>
);
