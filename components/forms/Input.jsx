import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-field{ display:flex; flex-direction:column; gap:6px; font-family:var(--font-sans); }
.jp-field__label{ font-size:var(--fs-sm); font-weight:600; color:var(--text-strong); }
.jp-field__hint{ font-size:var(--fs-xs); color:var(--text-muted); }
.jp-field__hint--error{ color:var(--danger-text); }
.jp-input-wrap{ position:relative; display:flex; align-items:center; }
.jp-input-wrap__icon{ position:absolute; left:14px; display:grid; place-items:center; color:var(--text-muted); pointer-events:none; }
.jp-input{
  width:100%; height:44px; padding:0 14px; font-family:inherit; font-size:var(--fs-md);
  color:var(--text-strong); background:var(--surface); border:1.5px solid var(--border-strong);
  border-radius:var(--radius-md); box-shadow:var(--shadow-inset); transition:border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out);
  -webkit-appearance:none; appearance:none; outline:none;
}
.jp-input::placeholder{ color:var(--text-faint); }
.jp-input--icon{ padding-left:42px; }
.jp-input:hover{ border-color:var(--text-faint); }
.jp-input:focus{ border-color:var(--border-brand); box-shadow:var(--focus-ring); }
.jp-input--error{ border-color:var(--danger); }
.jp-input--error:focus{ box-shadow:0 0 0 3px var(--danger-subtle); }
.jp-input:disabled{ opacity:.55; cursor:not-allowed; background:var(--bg-subtle); }
`;

export function Input({
  label, hint, error, leftIcon = null, id,
  className = "", ...rest
}) {
  useCSS("jp-input-css", CSS);
  const fid = id || (label ? "jp-" + label.replace(/\s+/g, "-").toLowerCase() : undefined);
  return (
    <div className={"jp-field " + className}>
      {label && <label className="jp-field__label" htmlFor={fid}>{label}</label>}
      <div className="jp-input-wrap">
        {leftIcon && <span className="jp-input-wrap__icon">{leftIcon}</span>}
        <input
          id={fid}
          className={["jp-input", leftIcon ? "jp-input--icon" : "", error ? "jp-input--error" : ""].filter(Boolean).join(" ")}
          aria-invalid={!!error}
          {...rest}
        />
      </div>
      {(error || hint) && (
        <span className={"jp-field__hint" + (error ? " jp-field__hint--error" : "")}>{error || hint}</span>
      )}
    </div>
  );
}
