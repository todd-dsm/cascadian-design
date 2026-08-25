import * as React from 'react';

/**
 * Action control. The primary is the only solid accent fill in the system —
 * one per view.
 *
 * @startingPoint section="Core" subtitle="Buttons, sizes and states" viewport="700x180"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = solid accent (one per view); danger is outlined, never filled red. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  block?: boolean;
  /** Leading icon element, 16px. */
  icon?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
