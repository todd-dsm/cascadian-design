import * as React from 'react';

/** Mono label above the trigger, on hover and focus. Short strings only. */
export interface TooltipProps {
  text: string;
  children?: React.ReactNode;
  className?: string;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;
