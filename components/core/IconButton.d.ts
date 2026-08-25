import * as React from 'react';
import type { ButtonProps } from './Button';

/** Square icon-only button. `label` is required — it becomes the accessible name. */
export interface IconButtonProps extends Omit<ButtonProps, 'icon' | 'block'> {
  label: string;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
