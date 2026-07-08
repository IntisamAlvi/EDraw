import * as React from "react";

export type IconName =
  | "ticket" | "trophy" | "clock" | "sparkles" | "check" | "x" | "plus" | "minus"
  | "chevron-down" | "chevron-right" | "chevron-left" | "arrow-right" | "dice"
  | "wallet" | "bell" | "user" | "search" | "menu" | "star" | "gift" | "info"
  | "alert" | "home" | "history" | "flame" | "credit-card" | "settings";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** Icon name from the E-Draw set */
  name: IconName;
  /** Pixel size (width & height). Default 20 */
  size?: number;
  /** Stroke width. Default 2 */
  strokeWidth?: number;
}

/** Inline, self-contained Lucide-subset icon. Inherits color via currentColor. */
export function Icon(props: IconProps): JSX.Element;
export const ICON_NAMES: IconName[];
