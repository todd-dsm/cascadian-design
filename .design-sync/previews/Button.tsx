import { Button } from 'cascadian-design';

export const Variants = () => (
  <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
    <Button variant="primary">Run process</Button>
    <Button variant="secondary" size="sm">Cancel</Button>
    <Button variant="ghost">Skip</Button>
    <Button variant="danger">Halt run</Button>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
    <Button variant="primary" size="sm">Small</Button>
    <Button variant="primary" size="md">Medium</Button>
    <Button variant="primary" size="lg">Large</Button>
  </div>
);
