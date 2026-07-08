import * as React from "react";
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color */
  tone?: "neutral" | "brand" | "win" | "jackpot" | "hot" | "info" | "danger" | "solid";
  /** Show a leading status dot */
  dot?: boolean;
}
/** Small status / category pill. */
export function Badge(props: BadgeProps): JSX.Element;
