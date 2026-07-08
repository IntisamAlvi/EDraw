import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-select-wrap{ position:relative; display:flex; align-items:center; }
.jp-select{
  width:100%; height:44px; padding:0 40px 0 14px; font-family:var(--font-sans); font-size:var(--fs-md);
  color:var(--text-strong); background:var(--surface); border:1.5px solid var(--border-strong);
  border-radius:var(--radius-md); box-shadow:var(--shadow-inset); cursor:pointer; outline:none;
  -webkit-appearance:none; appearance:none; transition:border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
}
.jp-select:hover{ border-color:var(--text-faint); }
.jp-select:focus{ border-color:var(--border-brand); box-shadow:var(--focus-ring); }
.jp-select:disabled{ opacity:.55; cursor:not-allowed; background:var(--bg-subtle); }
.jp-select-wrap__chev{ position:absolute; right:14px; color:var(--text-muted); pointer-events:none; display:grid; place-items:center; }
`;

export function Select({ label, hint, options = [], placeholder, id, className = "", children, ...rest }) {
  useCSS("jp-select-css", CSS);
  const fid = id || (label ? "jp-sel-" + label.replace(/\s+/g, "-").toLowerCase() : undefined);
  return (
    <div className={"jp-field " + className} style={{ display: "flex", flexDirection: "column", gap: 6, fontFamily: "var(--font-sans)" }}>
      {label && <label className="jp-field__label" htmlFor={fid} style={{ fontSize: "var(--fs-sm)", fontWeight: 600, color: "var(--text-strong)" }}>{label}</label>}
      <div className="jp-select-wrap">
        <select id={fid} className="jp-select" defaultValue={placeholder ? "" : undefined} {...rest}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((o) =>
            typeof o === "string"
              ? <option key={o} value={o}>{o}</option>
              : <option key={o.value} value={o.value}>{o.label}</option>
          )}
          {children}
        </select>
        <span className="jp-select-wrap__chev" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </span>
      </div>
      {hint && <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-muted)" }}>{hint}</span>}
    </div>
  );
}
