import * as React from "react";
export interface TabItem {
  value: string;
  label: string;
  /** Optional leading icon element */
  icon?: React.ReactNode;
  /** Optional count pill */
  count?: number;
}
export interface TabsProps {
  /** Tabs as strings or {value,label,icon?,count?} */
  tabs: (string | TabItem)[];
  /** Controlled active value */
  value?: string;
  /** Uncontrolled initial value */
  defaultValue?: string;
  onChange?: (value: string) => void;
  className?: string;
}
/** Pill-style segmented tab switcher. Controlled or uncontrolled. */
export function Tabs(props: TabsProps): JSX.Element;
