import { StatusDot } from 'cascadian-design';

export const States = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
    <StatusDot state="running">implementation verification</StatusDot>
    <StatusDot state="ok">recorded</StatusDot>
    <StatusDot state="warn">pending review</StatusDot>
    <StatusDot state="error">failed</StatusDot>
    <StatusDot state="idle">queued</StatusDot>
  </div>
);
