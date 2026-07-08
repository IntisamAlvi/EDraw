import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
@keyframes jp-toast-in{ from{ opacity:0; transform:translateY(10px) scale(.98);} to{ opacity:1; transform:none; } }
.jp-toast{
  display:flex; align-items:flex-start; gap:12px; font-family:var(--font-sans);
  background:var(--surface-raised); color:var(--text); border:1px solid var(--border);
  border-radius:var(--radius-lg); box-shadow:var(--shadow-lg); padding:14px 16px;
  min-width:280px; max-width:380px; animation:jp-toast-in var(--dur-base) var(--ease-spring);
}
.jp-toast__icon{ width:32px; height:32px; flex:none; border-radius:var(--radius-pill); display:grid; place-items:center; }
.jp-toast__icon--success{ background:var(--win-subtle); color:var(--win-text); }
.jp-toast__icon--info{ background:var(--info-subtle); color:var(--info); }
.jp-toast__icon--jackpot{ background:var(--jackpot-subtle); color:var(--jackpot-text); }
.jp-toast__icon--error{ background:var(--danger-subtle); color:var(--danger-text); }
.jp-toast__body{ flex:1; min-width:0; }
.jp-toast__title{ font-weight:700; font-size:var(--fs-sm); color:var(--text-strong); }
.jp-toast__msg{ font-size:var(--fs-sm); color:var(--text-muted); margin-top:2px; }
.jp-toast__close{ background:none; border:0; cursor:pointer; color:var(--text-faint); padding:2px; border-radius:var(--radius-sm); display:grid; place-items:center; }
.jp-toast__close:hover{ color:var(--text-strong); background:var(--bg-subtle); }
`;

const GLYPH = {
  success: '<polyline points="20 6 9 17 4 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  jackpot: '<path d="M9.94 14.34a2 2 0 0 0-1.6-1.6L3 11.7l5.34-1.04a2 2 0 0 0 1.6-1.6L11 3.66l1.06 5.4a2 2 0 0 0 1.6 1.6L19 11.7l-5.34 1.04a2 2 0 0 0-1.6 1.6L11 19.74Z"/>',
  error: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
};

export function Toast({ tone = "info", title, message, onClose, className = "", ...rest }) {
  useCSS("jp-toast-css", CSS);
  return (
    <div className={"jp-toast " + className} role="status" {...rest}>
      <span className={`jp-toast__icon jp-toast__icon--${tone}`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: GLYPH[tone] || GLYPH.info }} />
      </span>
      <div className="jp-toast__body">
        {title && <div className="jp-toast__title">{title}</div>}
        {message && <div className="jp-toast__msg">{message}</div>}
      </div>
      {onClose && (
        <button className="jp-toast__close" aria-label="Dismiss" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      )}
    </div>
  );
}
