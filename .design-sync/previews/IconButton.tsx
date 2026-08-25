import { IconButton } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
    <IconButton label="Re-run" variant="ghost"><i className="ph-duotone ph-arrow-clockwise" /></IconButton>
    <IconButton label="Close" variant="secondary"><i className="ph-duotone ph-x" /></IconButton>
  </div>
);
