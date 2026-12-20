/**
 * React Bits style StarBorder wrapper.
 * Subtle rotating conic border highlight framing the primary conversion CTA.
 */
export default function StarBorder({ children, className = '', speed = '4.5s' }) {
  return (
    <div className={`rb-star-border ${className}`.trim()}>
      <span
        className="rb-star-border-beam"
        aria-hidden="true"
        style={{ animationDuration: speed }}
      />
      <div className="rb-star-border-inner">{children}</div>
    </div>
  );
}
