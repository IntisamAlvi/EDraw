import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

/* Map a number to one of the brand "ball" hues, banded by tens. */
const HUES = [
  "var(--red-500)", "var(--orange-500)", "var(--amber-500)",
  "var(--green-500)", "var(--blue-500)", "var(--violet-500)", "var(--pink-500)",
];
export function ballColor(n) {
  return HUES[Math.floor(((n - 1) % 70) / 10)] || HUES[0];
}

const CSS = `
.jp-ball{
  --_c:var(--violet-500);
  position:relative; flex:none; display:grid; place-items:center; border-radius:50%;
  font-family:var(--font-display); font-weight:800; color:#fff;
  font-variant-numeric:tabular-nums; cursor:default; user-select:none;
  background:radial-gradient(circle at 35% 28%, color-mix(in oklab, var(--_c) 72%, white), var(--_c) 64%, color-mix(in oklab, var(--_c), black 30%));
  box-shadow:var(--shadow-sm); text-shadow:0 1px 2px rgba(0,0,0,.28);
  transition:transform var(--dur-fast) var(--ease-spring), box-shadow var(--dur-base) var(--ease-out), filter var(--dur-base) var(--ease-out);
}
.jp-ball::before{ content:""; position:absolute; top:14%; left:20%; width:34%; height:26%; border-radius:50%;
  background:radial-gradient(circle at 40% 40%, rgba(255,255,255,.85), rgba(255,255,255,0) 70%); }
.jp-ball--sm{ width:34px; height:34px; font-size:14px; }
.jp-ball--md{ width:48px; height:48px; font-size:19px; }
.jp-ball--lg{ width:64px; height:64px; font-size:26px; }
.jp-ball--xl{ width:84px; height:84px; font-size:34px; }

.jp-ball--button{ cursor:pointer; }
.jp-ball--button:hover{ transform:translateY(-2px) scale(1.05); box-shadow:var(--shadow-md); }
.jp-ball--button:active{ transform:scale(.94); }

/* unselected pickable number — quiet, hollow */
.jp-ball--empty{
  background:var(--surface); color:var(--text-muted); text-shadow:none;
  box-shadow:inset 0 0 0 1.5px var(--border-strong);
}
.jp-ball--empty::before{ display:none; }
.jp-ball--empty.jp-ball--button:hover{ box-shadow:inset 0 0 0 1.5px var(--brand); color:var(--text-strong); }

/* selected ring */
.jp-ball--selected{ box-shadow:0 0 0 3px var(--surface), 0 0 0 6px var(--_c), var(--shadow-md); }

/* matched winning ball */
.jp-ball--matched{ box-shadow:0 0 0 3px var(--surface), 0 0 0 6px var(--win), var(--shadow-win); }
.jp-ball__check{ position:absolute; bottom:-3px; right:-3px; width:42%; height:42%; border-radius:50%;
  background:var(--win); display:grid; place-items:center; box-shadow:var(--shadow-sm); }

/* greyed (drawn but not matched) */
.jp-ball--muted{ filter:grayscale(.85) opacity(.55); }

@keyframes jp-ball-pop{ 0%{ transform:scale(0) rotate(-30deg);} 70%{ transform:scale(1.12);} 100%{ transform:scale(1);} }
.jp-ball--pop{ animation:jp-ball-pop var(--dur-slow) var(--ease-spring) backwards; }
`;

export function NumberBall({
  n, size = "md", state = "default", color, asButton = false,
  pop = false, className = "", style = {}, ...rest
}) {
  useCSS("jp-ball-css", CSS);
  const c = color || ballColor(Number(n));
  const cls = [
    "jp-ball", `jp-ball--${size}`,
    state === "empty" ? "jp-ball--empty" : "",
    state === "selected" ? "jp-ball--selected" : "",
    state === "matched" ? "jp-ball--matched" : "",
    state === "muted" ? "jp-ball--muted" : "",
    asButton ? "jp-ball--button" : "",
    pop ? "jp-ball--pop" : "",
    className,
  ].filter(Boolean).join(" ");
  const Tag = asButton ? "button" : "span";
  return (
    <Tag className={cls} style={{ "--_c": c, ...style }} {...(asButton ? { type: "button" } : {})} {...rest}>
      {n != null ? String(n).padStart(2, "0") : ""}
      {state === "matched" && (
        <span className="jp-ball__check">
          <svg width="60%" height="60%" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </span>
      )}
    </Tag>
  );
}
