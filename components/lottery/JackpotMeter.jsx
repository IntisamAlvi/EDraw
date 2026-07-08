import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-meter{ font-family:var(--font-sans); text-align:center; }
.jp-meter__eyebrow{ font-size:var(--fs-xs); font-weight:800; letter-spacing:.14em; text-transform:uppercase; color:var(--text-muted); }
.jp-meter__amount{
  font-family:var(--font-display); font-weight:800; line-height:1; letter-spacing:-.02em; margin:6px 0;
  font-variant-numeric:tabular-nums;
  background:var(--grad-gold); -webkit-background-clip:text; background-clip:text; color:transparent;
  filter:drop-shadow(0 2px 10px oklch(0.805 0.150 78 / 0.35));
}
.jp-meter--sm .jp-meter__amount{ font-size:var(--fs-3xl); }
.jp-meter--md .jp-meter__amount{ font-size:var(--fs-5xl); }
.jp-meter--lg .jp-meter__amount{ font-size:var(--fs-6xl); }
.jp-meter__sub{ font-size:var(--fs-sm); color:var(--text-muted); }
.jp-meter--plain .jp-meter__amount{ background:none; color:var(--text-strong); -webkit-text-fill-color:currentColor; filter:none; }
`;

function format(amount, currency) {
  try {
    return new Intl.NumberFormat(undefined, { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
  } catch (e) {
    return currency + " " + Number(amount).toLocaleString();
  }
}

export function JackpotMeter({
  amount, currency = "USD", eyebrow = "Estimated jackpot", sublabel,
  size = "md", plain = false, className = "", ...rest
}) {
  useCSS("jp-meter-css", CSS);
  return (
    <div className={["jp-meter", `jp-meter--${size}`, plain ? "jp-meter--plain" : "", className].filter(Boolean).join(" ")} {...rest}>
      {eyebrow && <div className="jp-meter__eyebrow">{eyebrow}</div>}
      <div className="jp-meter__amount">{format(amount, currency)}</div>
      {sublabel && <div className="jp-meter__sub">{sublabel}</div>}
    </div>
  );
}
