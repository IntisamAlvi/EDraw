import * as React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "ghost" */
  variant?: "ghost" | "solid" | "outline";
  /** Control size. Default "md" */
  size?: "sm" | "md" | "lg";
  /** Required for accessibility — describes the action */
  "aria-label": string;
}

/** A square, icon-only button (toolbar actions, close buttons, nav). Always pass aria-label. */
export function IconButton(props: IconButtonProps): JSX.Element;
