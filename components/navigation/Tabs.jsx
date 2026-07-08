import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-tabs{ display:inline-flex; gap:4px; padding:4px; background:var(--surface-sunken); border-radius:var(--radius-pill); font-family:var(--font-sans); }
.jp-tab{
  appearance:none; border:0; background:transparent; cursor:pointer;
  font-family:inherit; font-weight:700; font-size:var(--fs-sm); color:var(--text-muted);
  padding:8px 16px; border-radius:var(--radius-pill); white-space:nowrap;
  display:inline-flex; align-items:center; gap:7px;
  transition:color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out);
}
.jp-tab:hover{ color:var(--text-strong); }
.jp-tab--active{ color:var(--brand); background:var(--surface); box-shadow:var(--shadow-sm); }
.jp-tab__count{ font-size:var(--fs-2xs); font-weight:700; padding:1px 6px; border-radius:var(--radius-pill); background:var(--bg-subtle); color:var(--text-muted); }
.jp-tab--active .jp-tab__count{ background:var(--brand-subtle); color:var(--brand-subtle-text); }
`;

export function Tabs({ tabs = [], value, defaultValue, onChange, className = "", ...rest }) {
  useCSS("jp-tabs-css", CSS);
  const norm = tabs.map((t) => (typeof t === "string" ? { value: t, label: t } : t));
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? norm[0]?.value);
  const active = isControlled ? value : internal;
  const select = (v) => { if (!isControlled) setInternal(v); onChange && onChange(v); };
  return (
    <div className={"jp-tabs " + className} role="tablist" {...rest}>
      {norm.map((t) => (
        <button
          key={t.value}
          role="tab"
          aria-selected={active === t.value}
          className={"jp-tab" + (active === t.value ? " jp-tab--active" : "")}
          onClick={() => select(t.value)}
        >
          {t.icon}
          {t.label}
          {t.count != null && <span className="jp-tab__count">{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
