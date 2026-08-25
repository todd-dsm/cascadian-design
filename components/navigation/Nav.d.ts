import * as React from 'react';

/**
 * Sticky product header — logo, links, and a right slot for controls.
 * 56px tall with a translucent blurred background.
 *
 * @startingPoint section="Navigation" subtitle="Product header bar" viewport="700x120"
 */
export interface NavProps extends React.HTMLAttributes<HTMLElement> {
  links?: Array<{ href: string; label: string }>;
  /** href of the current page — sets aria-current. */
  current?: string;
  right?: React.ReactNode;
}
export declare function Nav(props: NavProps): JSX.Element;
