import * as React from "react";
export interface CountdownTimerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Target time — Date, timestamp, or ISO string */
  to: string | number | Date;
  size?: "sm" | "md" | "lg";
  /** Include the days unit. Default true (set false to roll days into hours) */
  showDays?: boolean;
  /** Called once when the countdown reaches zero */
  onComplete?: () => void;
}
/** Ticking countdown to a draw close. Turns red under one hour remaining. */
export function CountdownTimer(props: CountdownTimerProps): JSX.Element;
