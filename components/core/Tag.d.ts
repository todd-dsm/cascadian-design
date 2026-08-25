import * as React from 'react';

/** Pill-shaped, sentence-case chip. Optionally removable. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  accent?: boolean;
  onRemove?: () => void;
}
export declare function Tag(props: TagProps): JSX.Element;
