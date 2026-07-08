import React from "react";
import { NumberBall } from "./NumberBall";
import { Badge } from "../display/Badge";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-ticket{
  position:relative; font-family:var(--font-sans); background:var(--surface-raised);
  border:1px solid var(--border); border-radius:var(--radius-lg); box-shadow:var(--shadow-sm);
  padding:18px 20px; display:flex; flex-direction:column; gap:14px; overflow:hidden;
}
/* perforation notches on the sides for a ticket feel */
.jp-ticket::before, .jp-ticket::after{
  content:""; position:absolute; top:50%; width:18px; height:18px; border-radius:50%;
  background:var(--bg-base); transform:translateY(-50%);
}
.jp-ticket::before{ left:-9px; } .jp-ticket::after{ right:-9px; }
.jp-ticket--won{ border-color:var(--win); box-shadow:var(--shadow-win); }
.jp-ticket__head{ display:flex; align-items:center; justify-content:space-between; gap:12px; }
.jp-ticket__game{ display:flex; flex-direction:column; gap:2px; }
.jp-ticket__game b{ font-family:var(--font-display); font-weight:800; font-size:var(--fs-lg); color:var(--text-strong); }
.jp-ticket__meta{ font-size:var(--fs-xs); color:var(--text-muted); }
.jp-ticket__nums{ display:flex; flex-wrap:wrap; gap:8px; }
.jp-ticket__foot{ display:flex; align-items:center; justify-content:space-between; gap:12px; border-top:1px dashed var(--border-strong); padding-top:12px; }
.jp-ticket__id{ font-family:var(--font-mono); font-size:var(--fs-xs); color:var(--text-faint); letter-spacing:.04em; }
.jp-ticket__prize{ text-align:right; }
.jp-ticket__prize small{ display:block; font-size:var(--fs-2xs); font-weight:700; letter-spacing:.08em; text-transform:uppercase; color:var(--text-muted); }
.jp-ticket__prize b{ font-family:var(--font-mono); font-weight:700; font-size:var(--fs-lg); color:var(--text-strong); font-variant-numeric:tabular-nums; }
.jp-ticket__prize b.win{ color:var(--win-text); }
`;

const STATUS = {
  active: { tone: "info", label: "Upcoming" },
  pending: { tone: "neutral", label: "Awaiting draw" },
  won: { tone: "win", label: "Winner" },
  lost: { tone: "neutral", label: "No win" },
};

export function TicketCard({
  game, drawLabel, numbers = [], winningNumbers = null, status = "active",
  ticketId, prize, prizeLabel = "Prize", className = "", children, ...rest
}) {
  useCSS("jp-ticket-css", CSS);
  const st = STATUS[status] || STATUS.active;
  const isMatch = (n) => winningNumbers && winningNumbers.includes(n);
  return (
    <div className={["jp-ticket", status === "won" ? "jp-ticket--won" : "", className].filter(Boolean).join(" ")} {...rest}>
      <div className="jp-ticket__head">
        <span className="jp-ticket__game">
          <b>{game}</b>
          {drawLabel && <span className="jp-ticket__meta">{drawLabel}</span>}
        </span>
        <Badge tone={st.tone} dot={status === "active"}>{st.label}</Badge>
      </div>
      <div className="jp-ticket__nums">
        {numbers.map((n, i) => (
          <NumberBall
            key={i}
            n={n}
            size="sm"
            state={winningNumbers ? (isMatch(n) ? "matched" : "muted") : "default"}
          />
        ))}
      </div>
      {children}
      {(ticketId || prize != null) && (
        <div className="jp-ticket__foot">
          <span className="jp-ticket__id">{ticketId}</span>
          {prize != null && (
            <span className="jp-ticket__prize">
              <small>{prizeLabel}</small>
              <b className={status === "won" ? "win" : ""}>{prize}</b>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
