import { Badge } from 'cascadian-design';

export const Tones = () => (
  <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
    <Badge tone="neutral">queued</Badge>
    <Badge tone="accent">12207</Badge>
    <Badge tone="ok">passed</Badge>
    <Badge tone="warn">review</Badge>
    <Badge tone="error">failed</Badge>
    <Badge tone="outline">draft</Badge>
  </div>
);
