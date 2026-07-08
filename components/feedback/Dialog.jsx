import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
@keyframes jp-overlay-in{ from{ opacity:0; } to{ opacity:1; } }
@keyframes jp-dialog-in{ from{ opacity:0; transform:translateY(16px) scale(.96);} to{ opacity:1; transform:none; } }
.jp-overlay{
  position:fixed; inset:0; z-index:var(--z-modal); display:grid; place-items:center; padding:24px;
  background:oklch(0.18 0.03 295 / 0.55); backdrop-filter:blur(4px);
  animation:jp-overlay-in var(--dur-base) var(--ease-out); font-family:var(--font-sans);
}
.jp-dialog{
  width:100%; max-width:440px; background:var(--surface-raised); color:var(--text);
  border-radius:var(--radius-xl); box-shadow:var(--shadow-xl); overflow:hidden;
  animation:jp-dialog-in var(--dur-slow) var(--ease-spring);
}
.jp-dialog__head{ display:flex; align-items:flex-start; gap:12px; padding:22px 22px 0; }
.jp-dialog__title{ font-family:var(--font-display); font-weight:800; font-size:var(--fs-xl); color:var(--text-strong); flex:1; margin:0; }
.jp-dialog__close{ background:none; border:0; cursor:pointer; color:var(--text-faint); padding:4px; border-radius:var(--radius-sm); display:grid; place-items:center; }
.jp-dialog__close:hover{ color:var(--text-strong); background:var(--bg-subtle); }
.jp-dialog__body{ padding:12px 22px 0; font-size:var(--fs-md); color:var(--text-muted); line-height:var(--lh-relaxed); }
.jp-dialog__foot{ display:flex; justify-content:flex-end; gap:10px; padding:22px; }
`;

export function Dialog({ open = true, title, onClose, footer, children, className = "", ...rest }) {
  useCSS("jp-dialog-css", CSS);
  if (!open) return null;
  return (
    <div className="jp-overlay" onClick={onClose}>
      <div className={"jp-dialog " + className} role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} {...rest}>
        <div className="jp-dialog__head">
          {title && <h2 className="jp-dialog__title">{title}</h2>}
          {onClose && (
            <button className="jp-dialog__close" aria-label="Close" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          )}
        </div>
        {children && <div className="jp-dialog__body">{children}</div>}
        {footer && <div className="jp-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
