import * as React from 'react';

/** 4px determinate or indeterminate bar. Omit `value` for indeterminate. */
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0–100. `undefined`/`null` renders the sweeping indeterminate state. */
  value?: number | null;
}
export declare function ProgressBar(props: ProgressBarProps): JSX.Element;
