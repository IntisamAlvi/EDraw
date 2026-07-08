import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-switch{ display:inline-flex; align-items:center; gap:10px; font-family:var(--font-sans); font-size:var(--fs-md); color:var(--text); cursor:pointer; user-select:none; }
.jp-switch input{ position:absolute; opacity:0; width:0; height:0; }
.jp-switch__track{
  width:46px; height:27px; flex:none; border-radius:var(--radius-pill); background:var(--border-strong);
  position:relative; transition:background var(--dur-base) var(--ease-out);
}
.jp-switch__thumb{
  position:absolute; top:3px; left:3px; width:21px; height:21px; border-radius:50%;
  background:#fff; box-shadow:var(--shadow-sm); transition:transform var(--dur-base) var(--ease-spring);
}
.jp-switch input:checked + .jp-switch__track{ background:var(--brand); }
.jp-switch input:checked + .jp-switch__track .jp-switch__thumb{ transform:translateX(19px); }
.jp-switch input:focus-visible + .jp-switch__track{ box-shadow:var(--focus-ring); }
.jp-switch:has(input:disabled){ opacity:.5; cursor:not-allowed; }
`;

export function Switch({ label, className = "", ...rest }) {
  useCSS("jp-switch-css", CSS);
  return (
    <label className={"jp-switch " + className}>
      <input type="checkbox" role="switch" {...rest} />
      <span className="jp-switch__track"><span className="jp-switch__thumb" /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
