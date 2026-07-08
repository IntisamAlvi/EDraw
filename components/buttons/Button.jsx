import React from "react";

/**
 * Button — the canonical action control.
 *
 * Styling + animation live in the global design-system stylesheet
 * (components/buttons/button.css, imported via styles.css) as the
 * .jp-btn classes, so plain HTML/DC markup gets the identical look:
 *     <a class="jp-btn jp-btn--primary jp-btn--md" href="…">…</a>
 * This component is the React wrapper over those same classes.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  block = false,
  loading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  type = "button",
  className = "",
  ...rest
}) {
  const cls = [
    "jp-btn",
    `jp-btn--${variant}`,
    `jp-btn--${size}`,
    block ? "jp-btn--block" : "",
    className,
  ].filter(Boolean).join(" ");
  return (
    <button type={type} className={cls} disabled={disabled || loading} {...rest}>
      {loading && <span className="jp-spin" aria-hidden="true" />}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  );
}
