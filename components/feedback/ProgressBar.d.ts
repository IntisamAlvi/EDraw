import * as React from "react";
export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  label?: string;
  /** Show the percentage on the right of the label row */
  showValue?: boolean;
  tone?: "brand" | "win" | "jackpot";
  size?: "md" | "lg";
}
/** Linear progress / meter (tickets sold, jackpot fill, upload). */
export function ProgressBar(props: ProgressBarProps): JSX.Element;
