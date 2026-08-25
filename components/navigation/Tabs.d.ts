import * as React from 'react';

/** Underlined tab strip. Controlled: pass `value` and `onChange`. */
export interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs?: Array<string | { value: string; label: string }>;
  value?: string;
  onChange?: (value: string) => void;
}
export declare function Tabs(props: TabsProps): JSX.Element;
