import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-iconbtn{
  display:inline-grid; place-items:center; cursor:pointer;
  border:1.5px solid transparent; border-radius:var(--radius-md);
  background:transparent; color:var(--text); padding:0;
  transition:background var(--dur-base) var(--ease-out), color var(--dur-base) var(--ease-out),
             transform var(--dur-fast) var(--ease-spring), box-shadow var(--dur-base) var(--ease-out);
  -webkit-tap-highlight-color:transparent;
}
.jp-iconbtn:hover{ background:var(--bg-subtle); color:var(--text-strong); }
.jp-iconbtn:active{ transform:scale(0.92); }
.jp-iconbtn:focus-visible{ outline:none; box-shadow:var(--focus-ring); }
.jp-iconbtn[disabled]{ opacity:.45; cursor:not-allowed; }
.jp-iconbtn--sm{ width:32px; height:32px; }
.jp-iconbtn--md{ width:40px; height:40px; }
.jp-iconbtn--lg{ width:48px; height:48px; border-radius:var(--radius-lg); }
.jp-iconbtn--solid{ background:var(--brand); color:var(--text-on-brand); box-shadow:var(--shadow-sm); }
.jp-iconbtn--solid:hover{ background:var(--brand-hover); color:var(--text-on-brand); }
.jp-iconbtn--outline{ border-color:var(--border-strong); }
.jp-iconbtn--outline:hover{ background:var(--bg-subtle); }
`;

export function IconButton({
  children,
  variant = "ghost",
  size = "md",
  "aria-label": ariaLabel,
  className = "",
  disabled = false,
  ...rest
}) {
  useCSS("jp-iconbtn-css", CSS);
  const cls = ["jp-iconbtn", `jp-iconbtn--${variant}`, `jp-iconbtn--${size}`, className]
    .filter(Boolean).join(" ");
  return (
    <button type="button" className={cls} aria-label={ariaLabel} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
