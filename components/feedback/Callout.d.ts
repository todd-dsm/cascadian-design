import * as React from 'react';

/** Block-level notice inside content. Not a toast — Callouts don't dismiss. */
export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'neutral' | 'accent' | 'warn' | 'error';
  title?: React.ReactNode;
  icon?: React.ReactNode;
}
export declare function Callout(props: CalloutProps): JSX.Element;
