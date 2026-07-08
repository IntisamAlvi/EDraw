import * as React from "react";
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Field label rendered above the input */
  label?: string;
  /** Helper text shown below the field */
  hint?: string;
  /** Error message — turns the field red and overrides hint */
  error?: string;
  /** Icon element rendered inside, on the left (use <Icon/>) */
  leftIcon?: React.ReactNode;
}
/** Text input with label, hint, error, and optional leading icon. */
export function Input(props: InputProps): JSX.Element;
