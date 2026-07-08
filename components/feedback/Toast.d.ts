import * as React from "react";
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "success" | "info" | "jackpot" | "error";
  title?: string;
  message?: string;
  /** Show a close button that calls this handler */
  onClose?: () => void;
}
/** A single notification toast. Position a stack of these fixed bottom-right; manage timing in app code. */
export function Toast(props: ToastProps): JSX.Element;
