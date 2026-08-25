import * as React from 'react';

/**
 * The Cascadian mark and wordmark. The mark inherits `currentColor`; the
 * wordmark is Elms Sans ExtraBold (800) and is never redrawn or substituted.
 *
 * @startingPoint section="Brand" subtitle="Mark and wordmark, light and dark" viewport="700x140"
 */
export interface LogoProps extends React.HTMLAttributes<HTMLElement> {
  /** Mark size in px. Below 16px, drop the wordmark. */
  size?: number;
  wordmark?: boolean;
  /** Pass '' to render a non-linking span. */
  href?: string;
}
export declare function Logo(props: LogoProps): JSX.Element;
