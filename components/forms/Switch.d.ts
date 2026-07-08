import * as React from "react";
export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional label shown beside the toggle */
  label?: string;
}
/** On/off toggle for settings (auto-renew, notifications, dark mode). */
export function Switch(props: SwitchProps): JSX.Element;
