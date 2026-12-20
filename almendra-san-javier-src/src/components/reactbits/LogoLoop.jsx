/**
 * React Bits style LogoLoop / marquee ribbon.
 * Seamless twin-track loop pausing on hover/focus and static under reduced motion.
 */
export default function LogoLoop({ items = [], speed = '32s', className = '' }) {
  const renderTrack = (hidden) => (
    <div className="rb-logo-track" aria-hidden={hidden || undefined}>
      {items.map((label, i) => (
        <span key={`${hidden ? 'b' : 'a'}-${i}`} className="rb-logo-item">
          <span className="rb-logo-sep" aria-hidden="true" />
          <span>{label}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`rb-logo-loop ${className}`.trim()}
      role="region"
      aria-label="Información destacada de Almendra"
      style={{ '--rb-loop-duration': speed }}
    >
      <div className="rb-logo-viewport">
        {renderTrack(false)}
        {renderTrack(true)}
      </div>
    </div>
  );
}
