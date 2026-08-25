import * as React from 'react';

/**
 * Label + control + hint/error wrapper. Every input in the system is wrapped
 * in a Field; a bare input with no label is a bug.
 *
 * @startingPoint section="Forms" subtitle="Labelled fields, hints and errors" viewport="700x260"
 */
export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode;
  htmlFor?: string;
  /** Shown when there is no error. */
  hint?: React.ReactNode;
  /** Replaces the hint and turns the message red. */
  error?: React.ReactNode;
}
export declare function Field(props: FieldProps): JSX.Element;
