import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-tip{ position:relative; display:inline-flex; }
.jp-tip__pop{
  position:absolute; bottom:calc(100% + 8px); left:50%; transform:translateX(-50%) translateY(4px);
  background:var(--surface-inverse); color:var(--text-inverse); font-family:var(--font-sans);
  font-size:var(--fs-xs); font-weight:600; line-height:1.3; padding:7px 10px; border-radius:var(--radius-sm);
  white-space:nowrap; box-shadow:var(--shadow-lg); opacity:0; pointer-events:none;
  transition:opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out); z-index:var(--z-overlay);
}
.jp-tip__pop::after{ content:""; position:absolute; top:100%; left:50%; transform:translateX(-50%);
  border:5px solid transparent; border-top-color:var(--surface-inverse); }
.jp-tip:hover .jp-tip__pop, .jp-tip:focus-within .jp-tip__pop{ opacity:1; transform:translateX(-50%) translateY(0); }
`;

export function Tooltip({ content, children, className = "", ...rest }) {
  useCSS("jp-tip-css", CSS);
  return (
    <span className={"jp-tip " + className} {...rest}>
      {children}
      <span className="jp-tip__pop" role="tooltip">{content}</span>
    </span>
  );
}
