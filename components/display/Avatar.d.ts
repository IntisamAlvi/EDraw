import * as React from "react";
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Full name — used for initials fallback and the aria-label */
  name?: string;
  /** Image URL; falls back to initials when absent */
  src?: string;
  size?: "sm" | "md" | "lg";
}
/** User avatar with image or initials fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
