/**
 * React Bits style ShinyText component.
 * Sweeps a restrained high-contrast sheen across eyebrow text on light surfaces.
 */
export default function ShinyText({
  text,
  disabled = false,
  speed = 3.8,
  className = '',
}) {
  return (
    <span
      className={`rb-shiny-text${disabled ? ' is-disabled' : ''} ${className}`.trim()}
      style={{ animationDuration: `${speed}s` }}
    >
      {text}
    </span>
  );
}
