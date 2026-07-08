import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-avatar{
  display:inline-grid; place-items:center; flex:none; overflow:hidden;
  border-radius:var(--radius-pill); background:var(--brand-subtle); color:var(--brand-subtle-text);
  font-family:var(--font-sans); font-weight:700; line-height:1; user-select:none;
  box-shadow:inset 0 0 0 1px var(--border);
}
.jp-avatar img{ width:100%; height:100%; object-fit:cover; display:block; }
.jp-avatar--sm{ width:28px; height:28px; font-size:11px; }
.jp-avatar--md{ width:40px; height:40px; font-size:15px; }
.jp-avatar--lg{ width:56px; height:56px; font-size:20px; }
`;

function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]).join("").toUpperCase();
}

export function Avatar({ name = "", src, size = "md", className = "", ...rest }) {
  useCSS("jp-avatar-css", CSS);
  return (
    <span className={["jp-avatar", `jp-avatar--${size}`, className].filter(Boolean).join(" ")} aria-label={name} {...rest}>
      {src ? <img src={src} alt={name} /> : initials(name)}
    </span>
  );
}
