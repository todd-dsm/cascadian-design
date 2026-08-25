import * as React from 'react';

/**
 * Data table with mono uppercase heads and hairline row rules. No zebra
 * striping — hover is the row affordance.
 *
 * @startingPoint section="Navigation" subtitle="Process run table" viewport="700x240"
 */
export interface TableColumn {
  key: string;
  label: React.ReactNode;
  /** Right-aligns and sets tabular mono numerals. */
  numeric?: boolean;
}
export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  columns?: TableColumn[];
  rows?: Array<Record<string, React.ReactNode> & { id?: string | number }>;
}
export declare function Table(props: TableProps): JSX.Element;
