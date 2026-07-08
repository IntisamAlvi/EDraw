import * as React from "react";
export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Tooltip text/content shown on hover or focus */
  content: React.ReactNode;
  children: React.ReactNode;
}
/** Hover/focus tooltip positioned above the trigger. Wrap any element. */
export function Tooltip(props: TooltipProps): JSX.Element;
