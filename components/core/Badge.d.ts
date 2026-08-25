import * as React from 'react';

/**
 * Small uppercase mono status marker. Always a state or a classification —
 * never a decorative label.
 *
 * @startingPoint section="Core" subtitle="Badges and tags" viewport="700x140"
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'ok' | 'warn' | 'error' | 'outline';
}
export declare function Badge(props: BadgeProps): JSX.Element;
