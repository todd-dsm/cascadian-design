import { Callout } from 'cascadian-design';

export const Tones = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
    <Callout tone="warn" title="Outcome not countersigned">
      6.4.2 completed but no reviewer signature is recorded.
    </Callout>
    <Callout tone="error" title="Verification failed">
      6.4.3 implementation verification failed with two blocking findings.
    </Callout>
  </div>
);
