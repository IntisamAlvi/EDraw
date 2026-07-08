import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-check{ display:inline-flex; align-items:center; gap:10px; font-family:var(--font-sans); font-size:var(--fs-md); color:var(--text); cursor:pointer; user-select:none; }
.jp-check input{ position:absolute; opacity:0; width:0; height:0; }
.jp-check__box{
  width:22px; height:22px; flex:none; display:grid; place-items:center;
  border:1.5px solid var(--border-strong); background:var(--surface);
  border-radius:var(--radius-sm); transition:all var(--dur-fast) var(--ease-out); color:#fff;
}
.jp-check--radio .jp-check__box{ border-radius:var(--radius-pill); }
.jp-check__box svg{ opacity:0; transform:scale(.5); transition:all var(--dur-fast) var(--ease-spring); }
.jp-check input:checked + .jp-check__box{ background:var(--brand); border-color:var(--brand); }
.jp-check input:checked + .jp-check__box svg{ opacity:1; transform:scale(1); }
.jp-check--radio input:checked + .jp-check__box{ background:var(--surface); }
.jp-check--radio .jp-check__dot{ width:11px; height:11px; border-radius:50%; background:var(--brand); transform:scale(0); transition:transform var(--dur-fast) var(--ease-spring); }
.jp-check--radio input:checked + .jp-check__box .jp-check__dot{ transform:scale(1); }
.jp-check input:focus-visible + .jp-check__box{ box-shadow:var(--focus-ring); }
.jp-check input:disabled ~ *{ opacity:.5; }
.jp-check:has(input:disabled){ cursor:not-allowed; }
`;

export function Checkbox({ label, className = "", ...rest }) {
  useCSS("jp-check-css", CSS);
  return (
    <label className={"jp-check " + className}>
      <input type="checkbox" {...rest} />
      <span className="jp-check__box">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}

export function Radio({ label, className = "", ...rest }) {
  useCSS("jp-check-css", CSS);
  return (
    <label className={"jp-check jp-check--radio " + className}>
      <input type="radio" {...rest} />
      <span className="jp-check__box"><span className="jp-check__dot" /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
