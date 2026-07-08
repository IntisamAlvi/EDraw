import * as React from "react";

/**
 * Interactive number grid for building a lottery line.
 * @startingPoint section="Lottery" subtitle="Pick-N number grid with Quick Pick" viewport="700x420"
 */
export interface NumberPickerProps {
  /** Lowest selectable number. Default 1 */
  min?: number;
  /** Highest selectable number. Default 49 */
  max?: number;
  /** How many numbers must be picked. Default 6 */
  pick?: number;
  /** Grid columns. Default 10 */
  cols?: number;
  /** Controlled selection (sorted ascending) */
  value?: number[];
  /** Uncontrolled initial selection */
  defaultValue?: number[];
  /** Fires with the new selection array on every change */
  onChange?: (selected: number[]) => void;
  className?: string;
}
/** Pick-N grid built from NumberBall, with a Quick Pick randomizer and a per-line cap. */
export function NumberPicker(props: NumberPickerProps): JSX.Element;
