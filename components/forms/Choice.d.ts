import * as React from 'react';

/**
 * The three boolean controls. All are native inputs with a styled appearance —
 * no script, no roving tabindex.
 *
 * @startingPoint section="Forms" subtitle="Checkbox, radio and switch" viewport="700x140"
 */
export interface ChoiceProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
}
export declare function Checkbox(props: ChoiceProps): JSX.Element;
/** Radio — for 2–3 mutually exclusive options. Above that, use Select. */
export declare function Radio(props: ChoiceProps): JSX.Element;
/** Switch — for settings that take effect immediately, with no Save step. */
export declare function Switch(props: ChoiceProps): JSX.Element;
