import { Tag } from 'cascadian-design';

export const Default = () => (
  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
    <Tag>agent-01</Tag>
    <Tag accent onRemove={() => {}}>agent-03</Tag>
  </div>
);
