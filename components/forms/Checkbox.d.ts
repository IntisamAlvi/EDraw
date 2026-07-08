import * as React from "react";
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Label text shown beside the control */
  label?: string;
}
/** Checkbox with the brand check animation. */
export function Checkbox(props: CheckboxProps): JSX.Element;
/** Radio button — same API; group them with a shared `name`. */
export function Radio(props: CheckboxProps): JSX.Element;
