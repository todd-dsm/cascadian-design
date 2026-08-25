import * as React from 'react';

/** Single-line text input. Set `mono` for identifiers, paths and commands. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
  invalid?: boolean;
}
export declare function Input(props: InputProps): JSX.Element;

/** Multi-line input; vertically resizable, 84px minimum. */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
  invalid?: boolean;
}
export declare function Textarea(props: TextareaProps): JSX.Element;
