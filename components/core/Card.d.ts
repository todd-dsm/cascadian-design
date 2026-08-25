import * as React from 'react';

/**
 * Surface container for a genuinely discrete item. Not a layout device —
 * use whitespace and grid for structure.
 *
 * @startingPoint section="Core" subtitle="Content card with header and footer" viewport="700x220"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  title?: React.ReactNode;
  /** Right-aligned header slot — badges, status, menu. */
  meta?: React.ReactNode;
  footer?: React.ReactNode;
  elevation?: 'xs' | 'sm' | 'md' | 'lg';
  /** Renders as an anchor and enables the hover lift. */
  href?: string;
}
export declare function Card(props: CardProps): JSX.Element;
