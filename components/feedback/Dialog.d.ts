import * as React from "react";
export interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controls visibility. Default true */
  open?: boolean;
  title?: string;
  /** Close handler — fired by the X and overlay click */
  onClose?: () => void;
  /** Footer node, typically the action Buttons */
  footer?: React.ReactNode;
  children?: React.ReactNode;
}
/** Centered modal dialog with overlay, blur, and spring entrance. */
export function Dialog(props: DialogProps): JSX.Element;
