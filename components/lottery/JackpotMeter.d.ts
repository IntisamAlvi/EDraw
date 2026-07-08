import * as React from "react";

/**
 * Hero prize-amount display.
 * @startingPoint section="Lottery" subtitle="Gold gradient jackpot amount" viewport="700x220"
 */
export interface JackpotMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Prize amount (number) */
  amount: number;
  /** ISO currency code. Default "USD" */
  currency?: string;
  /** Small label above the figure */
  eyebrow?: string;
  /** Small label below (e.g. "Rolled over 3 times") */
  sublabel?: string;
  size?: "sm" | "md" | "lg";
  /** Drop the gold gradient for a solid foreground figure */
  plain?: boolean;
}
/** The big gold jackpot number — the emotional centerpiece of the lobby. */
export function JackpotMeter(props: JackpotMeterProps): JSX.Element;
