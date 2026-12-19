/**
 * v21 ، PageBackdrop
 *
 * A faint, full-page photo layer that sits behind the content of a page
 * (fixed to the viewport, pointer-transparent, theme-aware).
 *
 * Owner request (2026-12-19): the homepage uses the uploaded conference
 * photo, and every dedicated page (products / news / notes) gets a related
 * photo, faded enough to stay readable in BOTH light and dark themes.
 *
 * The visual tuning (opacity / filters per theme) lives in globals.css
 * under the `.page-backdrop` rules so all pages stay consistent.
 */
import type { CSSProperties } from "react";

type Props = {
  src: string;
  /** background-position value, e.g. "center top" */
  position?: string;
  /** extra inline overrides (rarely needed) */
  style?: CSSProperties;
};

export default function PageBackdrop({ src, position = "center", style }: Props) {
  return (
    <div
      aria-hidden="true"
      className="page-backdrop"
      style={{
        backgroundImage: `url('${src}')`,
        backgroundPosition: position,
        ...style,
      }}
    />
  );
}
