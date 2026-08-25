import * as React from 'react';

/**
 * The signature layout component: process steps indented by `depth`, each
 * arriving one `--stagger` after the last. Wrap them in `Cascade`.
 *
 * @startingPoint section="Brand" subtitle="Indented process cascade" viewport="700x200"
 */
export interface CascadeStepProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Clause number, e.g. '6.4.2'. Rendered mono in a fixed 58px column. */
  id?: string;
  name?: React.ReactNode;
  /** Indent level; each level is one `--step` (20px) and one stagger beat. */
  depth?: number;
  state?: 'queued' | 'active' | 'done';
  /** Right-hand slot — badges, StatusDot, duration. */
  meta?: React.ReactNode;
}
export declare function CascadeStep(props: CascadeStepProps): JSX.Element;

export interface CascadeProps extends React.HTMLAttributes<HTMLDivElement> {}
export declare function Cascade(props: CascadeProps): JSX.Element;
