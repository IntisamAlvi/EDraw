import * as React from "react";
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `feature` uses the jackpot gradient + white text for hero cards */
  variant?: "default" | "raised" | "feature";
  /** Apply default internal padding. Default true */
  padded?: boolean;
  /** Lift + deepen shadow on hover; use for clickable cards */
  interactive?: boolean;
}
/** Surface container for grouping content. */
export function Card(props: CardProps): JSX.Element;
