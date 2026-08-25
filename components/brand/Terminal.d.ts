import * as React from 'react';

/**
 * Terminal transcript block — Cascadian's primary surface. Dark in both
 * themes; a terminal is a terminal.
 *
 * @startingPoint section="Brand" subtitle="CLI transcript with title bar" viewport="700x300"
 */
export interface TerminalLine {
  /** Prompt glyph: '❯' for input, '✓ ! ▸ ·' for output states. */
  prompt?: string;
  text: string;
  tone?: 'dim' | 'ok' | 'warn' | 'error' | 'accent' | 'cmd';
  /** Trailing dim metadata — agent id, duration. */
  note?: string;
}
export interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Renders the title bar above the transcript. */
  title?: string;
  lines?: Array<string | TerminalLine>;
  caret?: boolean;
}
export declare function Terminal(props: TerminalProps): JSX.Element;
