/**
 * React Bits style GlareHover wrapper.
 * Sweeps a diagonal specular glare across interactive cards on hover.
 */
export default function GlareHover({ children, className = '' }) {
  return (
    <div className={`rb-glare-hover ${className}`.trim()}>
      <span className="rb-glare-sweep" aria-hidden="true" />
      {children}
    </div>
  );
}
