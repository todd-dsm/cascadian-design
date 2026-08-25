import * as React from 'react';

/** Modal at the top elevation, over a blurred scrim. Max width 440px. */
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  onClose?: () => void;
  /** Footer buttons, right-aligned. Defaults to a single Close. */
  actions?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;
