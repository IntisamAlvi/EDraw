import * as React from "react";

/**
 * The signature E-Draw lottery ball.
 * @startingPoint section="Lottery" subtitle="Ball states & sizes" viewport="700x180"
 */
export interface NumberBallProps extends React.HTMLAttributes<HTMLElement> {
  /** The number shown (zero-padded to 2 digits). Omit for a blank ball. */
  n?: number | string;
  size?: "sm" | "md" | "lg" | "xl";
  /** Visual state */
  state?: "default" | "empty" | "selected" | "matched" | "muted";
  /** Override the auto hue (by-tens) with a specific CSS color */
  color?: string;
  /** Render as a <button> with hover/press affordance */
  asButton?: boolean;
  /** Play the pop-in animation (use a staggered animation-delay for draws) */
  pop?: boolean;
}
/** Glossy lottery ball. Color is derived from the number unless `color` is set. */
export function NumberBall(props: NumberBallProps): JSX.Element;
/** Returns the brand hue for a number (banded by tens). */
export function ballColor(n: number): string;
