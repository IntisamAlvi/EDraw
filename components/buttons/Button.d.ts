import * as React from "react";

/**
 * Primary action control for E-Draw.
 * @startingPoint section="Buttons" subtitle="All variants & sizes" viewport="700x180"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `jackpot` uses the festive gradient — reserve for the single hero action. */
  variant?: "primary" | "secondary" | "ghost" | "danger" | "jackpot";
  /** Control height. Default "md" */
  size?: "sm" | "md" | "lg";
  /** Stretch to fill the container width */
  block?: boolean;
  /** Show a spinner and disable interaction */
  loading?: boolean;
  /** Icon element rendered before the label (use <Icon/>) */
  leftIcon?: React.ReactNode;
  /** Icon element rendered after the label */
  rightIcon?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
