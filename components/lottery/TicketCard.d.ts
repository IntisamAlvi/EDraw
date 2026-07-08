import * as React from "react";

/**
 * A purchased (or in-progress) lottery ticket.
 * @startingPoint section="Lottery" subtitle="Ticket with numbers, status & prize" viewport="380x260"
 */
export interface TicketCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Game name, e.g. "Mega 6/49" */
  game: string;
  /** Draw description, e.g. "Draw Fri 20 Jun · 8:00pm" */
  drawLabel?: string;
  /** The player's chosen numbers */
  numbers: number[];
  /** Winning numbers — when provided, balls render as matched/muted */
  winningNumbers?: number[] | null;
  status?: "active" | "pending" | "won" | "lost";
  /** Ticket reference, shown in the footer (mono) */
  ticketId?: string;
  /** Prize string for the footer, e.g. "$50.00" or "—" */
  prize?: string;
  /** Footer prize caption. Default "Prize" */
  prizeLabel?: string;
}
/** Ticket with perforated edges, status badge, numbers, and a prize footer. Composes NumberBall + Badge. */
export function TicketCard(props: TicketCardProps): JSX.Element;
