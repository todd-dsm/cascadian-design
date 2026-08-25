import * as React from 'react';

/**
 * Inline run state: a coloured dot plus a mono word. The system's primary way
 * of showing what an agent is doing.
 *
 * @startingPoint section="Feedback" subtitle="Run states with animated running dot" viewport="700x120"
 */
export interface StatusDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** `running` pulses; every other state is static. */
  state?: 'idle' | 'ok' | 'warn' | 'error' | 'running';
}
export declare function StatusDot(props: StatusDotProps): JSX.Element;
