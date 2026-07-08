import * as React from "react";
export interface SelectOption { value: string; label: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  /** Options as strings or {value,label} objects */
  options?: (string | SelectOption)[];
  /** Disabled first option shown when nothing is chosen */
  placeholder?: string;
}
/** Styled native select with a custom chevron. */
export function Select(props: SelectProps): JSX.Element;
