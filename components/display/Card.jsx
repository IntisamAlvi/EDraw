import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-card{
  background:var(--surface-raised); border:1px solid var(--border); border-radius:var(--radius-lg);
  box-shadow:var(--shadow-sm); overflow:hidden; font-family:var(--font-sans); color:var(--text);
  transition:transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.jp-card--pad{ padding:var(--space-6); }
.jp-card--raised{ box-shadow:var(--shadow-md); border-color:transparent; }
.jp-card--interactive{ cursor:pointer; }
.jp-card--interactive:hover{ transform:translateY(-3px); box-shadow:var(--shadow-lg); }
.jp-card--feature{ border:0; color:#fff; background:var(--grad-jackpot); box-shadow:var(--shadow-brand); }
`;

export function Card({ variant = "default", padded = true, interactive = false, className = "", children, ...rest }) {
  useCSS("jp-card-css", CSS);
  const cls = [
    "jp-card",
    padded ? "jp-card--pad" : "",
    variant === "raised" ? "jp-card--raised" : "",
    variant === "feature" ? "jp-card--feature" : "",
    interactive ? "jp-card--interactive" : "",
    className,
  ].filter(Boolean).join(" ");
  return <div className={cls} {...rest}>{children}</div>;
}
