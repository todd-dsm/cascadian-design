import * as React from 'react';

/** Light/dark switch. Flips `data-theme` on the target element. */
export interface ThemeToggleProps {
  /** CSS selector for the themed root. Default 'html'. */
  target?: string;
  className?: string;
}
export declare function ThemeToggle(props: ThemeToggleProps): JSX.Element;
