import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-badge{
  display:inline-flex; align-items:center; gap:5px; font-family:var(--font-sans);
  font-weight:700; font-size:var(--fs-xs); line-height:1; letter-spacing:.01em;
  padding:5px 9px; border-radius:var(--radius-pill); white-space:nowrap;
  background:var(--bg-subtle); color:var(--text);
}
.jp-badge--brand{ background:var(--brand-subtle); color:var(--brand-subtle-text); }
.jp-badge--win{ background:var(--win-subtle); color:var(--win-text); }
.jp-badge--jackpot{ background:var(--jackpot-subtle); color:var(--jackpot-text); }
.jp-badge--hot{ background:var(--hot-subtle); color:var(--hot); }
.jp-badge--info{ background:var(--info-subtle); color:var(--info); }
.jp-badge--danger{ background:var(--danger-subtle); color:var(--danger-text); }
.jp-badge--solid{ background:var(--brand); color:var(--text-on-brand); }
.jp-badge__dot{ width:6px; height:6px; border-radius:50%; background:currentColor; }
`;

export function Badge({ tone = "neutral", dot = false, className = "", children, ...rest }) {
  useCSS("jp-badge-css", CSS);
  const map = { neutral: "", brand: "jp-badge--brand", win: "jp-badge--win", jackpot: "jp-badge--jackpot", hot: "jp-badge--hot", info: "jp-badge--info", danger: "jp-badge--danger", solid: "jp-badge--solid" };
  return (
    <span className={["jp-badge", map[tone] || "", className].filter(Boolean).join(" ")} {...rest}>
      {dot && <span className="jp-badge__dot" />}
      {children}
    </span>
  );
}
